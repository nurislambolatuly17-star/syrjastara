import { AppliedSheet } from '@/components/sheets/AppliedSheet';
import { useOverlay } from '@/components/ui/Overlay';
import { useAppData } from '@/hooks/useAppData';
import type { CatalogItem } from '@/types/catalog';

/** Подача заявки: сохранить и показать лист с подтверждением. */
export function useApply() {
  const { apply } = useAppData();
  const { openSheet } = useOverlay();
  return (item: CatalogItem) => {
    apply(item.id);
    openSheet(<AppliedSheet item={item} />);
  };
}
