import { products, subcategorySlug } from "@/data/catalog";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim().toLowerCase() ?? "";
  const category = searchParams.get("category")?.trim().toLowerCase() ?? "";
  const subcategory = searchParams.get("subcategory")?.trim() ?? "";

  const filteredProducts = products.filter((product) => {
    const matchesQuery = `${product.name} ${product.description} ${product.category} ${product.subcategory ?? ""}`
      .toLowerCase()
      .includes(query);
    const matchesCategory =
      !category ||
      category === "liquor" ||
      category === "offers" ||
      product.category.toLowerCase() === category;
    const matchesSubcategory =
      !subcategory ||
      subcategorySlug(product.subcategory ?? "") === subcategorySlug(subcategory);

    return matchesQuery && matchesCategory && matchesSubcategory;
  });

  return Response.json(
    { products: filteredProducts },
    { headers: { "Cache-Control": "no-store" } },
  );
}
