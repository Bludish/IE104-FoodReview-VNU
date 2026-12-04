import { useState } from "react";
import { budgets, sortOptions, updateSortOrders } from "./usePlaceFilters";
import { Modal } from "../../shared/ui/Modal";
import { Select } from "../../shared/ui/Select";

const emptySelection = { area: [], category: [], budget: "", sort: [] };

export function FilterPanel({ filters, areas, categories, onApply, onClose }) {
  const [draft, setDraft] = useState({
    area: filters.area,
    category: filters.category,
    budget: filters.budget,
    sort: filters.sort,
  });
  const fields = [
    {
      key: "area",
      label: "Khu vực",
      options: areas.map(({ id, name }) => ({ value: id, label: name })),
      multiple: true,
      placeholder: "Toàn Làng Đại học",
    },
    {
      key: "category",
      label: "Danh mục món",
      options: categories.map(({ id, name }) => ({ value: id, label: name })),
      multiple: true,
      placeholder: "Tất cả món ăn",
    },
    {
      key: "sort", label: "Tiêu chí quán", options: sortOptions,
      multiple: true, ordered: true, placeholder: "Tất cả quán",
    },
    { key: "budget", label: "Mức giá", options: budgets },
  ];

  return (
    <Modal title="Tìm đúng quán bạn thích" onClose={onClose}>
      <form onSubmit={(event) => {
        event.preventDefault();
        onApply(draft);
        onClose();
      }}>
        {fields.map(({ key, label, options, multiple, ordered, placeholder }) => (
          <div className="field" key={key}>
            <span>{label}{multiple && <small className="filter-field-hint">{ordered ? "Đáp ứng tất cả mục đã chọn" : "Chọn nhiều"}</small>}</span>
            <Select
              label={label}
              value={draft[key]}
              onChange={(value) => setDraft((current) => ({
                ...current, [key]: ordered ? updateSortOrders(current.sort, value) : value,
              }))}
              inline
              multiple={multiple}
              ordered={ordered}
              placeholder={placeholder}
            >
              {options.map(({ value, label: optionLabel }) => (
                <option key={value} value={value}>{optionLabel}</option>
              ))}
            </Select>
            {ordered && draft.sort.includes("rating") && (
              <small className="filter-field-hint">Điểm trung bình từ bài do người dùng đăng.</small>
            )}
          </div>
        ))}
        <div className="form-actions">
          <button type="button" className="button secondary" onClick={() => setDraft(emptySelection)}>
            Đặt lại
          </button>
          <button type="submit" className="button primary">
            Áp dụng bộ lọc
          </button>
        </div>
      </form>
    </Modal>
  );
}
