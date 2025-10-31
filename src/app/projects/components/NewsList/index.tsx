import { Suspense } from "react";
import { getNews } from "@/features/news";
import NewsList from "./NewsList";
import NewsListSkeleton from "./skeleton";

// export default function NewsSection() {
//   return (
//     <Suspense fallback={<NewsListSkeleton />}>
//       <NewsListWrapper />
//     </Suspense>
//   );
// }

export default async function NewsListWrapper() {
  const news = await getNews();
  return <NewsList news={news} />;
}
