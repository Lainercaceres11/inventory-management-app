import Header from "@/components/header";
import { Pagination } from "@/components/pagination";
import { Sidebar } from "@/components/sidebar";
import { deleteProducts } from "@/libs/actions/deleteProduct";
import { getCurrentUser } from "@/libs/auth";
import { prisma } from "@/libs/prisma";
import { Trash } from "lucide-react";

type InventoryPageProps = {
  searchParams: Promise<{ q?: string; page?: string }>;
};

export default async function InventoryPage({
  searchParams,
}: InventoryPageProps) {
  const params = await searchParams;
  const q = (params.q || "").trim().toLowerCase();
  const page = Number(params.page) || 1;
  const user = await getCurrentUser();
  const userId = user.id;
  const pageSize = 10;

  const where = {
    userId,
    ...(q ? { name: { contains: q, mode: "insensitive" as const } } : {}),
  };

  const [totalProducts, totalItems] = await Promise.all([
    prisma.product.count({ where }),
    prisma.product.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(totalProducts / pageSize));

  const handleDeleteProduct = async (formData: FormData) => {
    "use server";
    await deleteProducts(formData);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar currentPath="/inventory" />
      <section className="ml-64 p-8">
        <Header
          title="Inventory"
          description="Manage your products and track inventory levels."
        />

        <div className="space-y-6">
          <div className="bg- white border border-gray-200 p-6">
            <form action="/inventory" method="GET" className="flex gap-2">
              <input
                name="q"
                type="search"
                placeholder="Search product..."
                className="flex-1 text-gray-900 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
              />

              <button className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                Search
              </button>
            </form>
          </div>
          <div className="bg-white rounded-lg border border-gray-700 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-5">
                <tr className="font-bold">
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">
                    Sku
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">
                    Low stock at
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="w-full divide-y divide-gray-200">
                {totalItems.map((product, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 text-sm  text-gray-500">
                      {product.name}
                    </td>

                    <td className="px-6 py-4 text-sm  text-gray-500">
                      {product.sku || "N/A"}
                    </td>

                    <td className="px-6 py-4 text-sm  text-gray-500">
                      {Number(product.price).toFixed(2)}
                    </td>

                    <td className="px-6 py-4 text-sm  text-gray-500">
                      {Number(product.quantity)}
                    </td>

                    <td className="px-6 py-4 text-sm  text-gray-500">
                      {product.lowStockAt || "N/A"}
                    </td>

                    <td className="px-6 py-4 text-sm  text-gray-500">
                      <form action={handleDeleteProduct}>
                        <input
                          type="text"
                          className="hidden"
                          name="id"
                          value={product.id}
                        />
                        <button
                          aria-label="Delete product"
                          className="text-red-500 hover:text-red-900"
                        >
                          <Trash />
                        </button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <Pagination
              baseUrl="/inventory"
              currentPage={page}
              totalPages={totalPages}
              searchParams={{
                q: q,
                pageSize: String(page),
              }}
            />
          )}
        </div>
      </section>
    </div>
  );
}
