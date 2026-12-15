import { CollectionsData } from '@/app/(main)/ressources/[collectionId]/collectionsData';
import Collections from '@/app/(main)/ressources/[collectionId]/page';
import { PREFIXE_IFRAME } from '@/lib/utils/iframe';
import { redirect } from 'next/navigation';

export { generateMetadata } from '@/app/(main)/ressources/[collectionId]/page';

const CollectionsIframe = async ({ params }: { params: Promise<{ collectionId: string }> }) => {
  const { collectionId } = await params;
  if (!CollectionsData.some((c) => c.slug === collectionId)) {
    redirect(`${PREFIXE_IFRAME}/ressources`);
  }
  return <Collections params={params} />;
};

export default CollectionsIframe;
