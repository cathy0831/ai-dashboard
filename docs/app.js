/**
 * 生活物資管理列表 - 應用程式
 * 主要邏輯檔案
 */

// ============================================
// 模擬數據集
// ============================================
const inventoryData = [
  {
    id: "item-001",
    name: "米",
    category: "食品飲料",
    quantity: 5,
    unit: "包",
    purchaseDate: "2024-08-01",
    expiryDate: "2025-01-15",
    notes: "10kg/包"
  },
  {
    id: "item-002",
    name: "牛奶",
    category: "食品飲料",
    quantity: 2,
    unit: "盒",
    purchaseDate: "2024-08-10",
    expiryDate: "2024-08-20",
    notes: "1L/盒"
  },
  {
    id: "item-003",
    name: "衛生紙",
    category: "日用清潔",
    quantity: 10,
    unit: "包",
    purchaseDate: "2024-07-15",
    expiryDate: null,
    notes: "2層/包"
  },
  {
    id: "item-004",
    name: "洗碗精",
    category: "日用清潔",
    quantity: 2,
    unit: "瓶",
    purchaseDate: "2024-08-05",
    expiryDate: "2025-08-05",
    notes: "500ml/瓶"
  },
  {
    id: "item-005",
    name: "毛巾",
    category: "日用清潔",
    quantity: 3,
    unit: "條",
    purchaseDate: "2024-07-20",
    expiryDate: null,
    notes: "棉質"
  },
  {
    id: "item-006",
    name: "T恤",
    category: "衣服鞋帽",
    quantity: 4,
    unit: "件",
    purchaseDate: "2024-06-15",
    expiryDate: null,
    notes: "M號"
  },
  {
    id: "item-007",
    name: "牛仔褲",
    category: "衣服鞋帽",
    quantity: 2,
    unit: "件",
    purchaseDate: "2024-07-01",
    expiryDate: null,
    notes: "32吋"
  },
  {
    id: "item-008",
    name: "運動鞋",
    category: "衣服鞋帽",
    quantity: 1,
    unit: "雙",
    purchaseDate: "2024-08-01",
    expiryDate: null,
    notes: "黑色"
  },
  {
    id: "item-009",
    name: "LED 燈泡",
    category: "家電電子",
    quantity: 6,
    unit: "個",
    purchaseDate: "2024-07-10",
    expiryDate: "2027-07-10",
    notes: "10W"
  },
  {
    id: "item-010",
    name: "充電線",
    category: "家電電子",
    quantity: 3,
    unit: "條",
    purchaseDate: "2024-08-01",
    expiryDate: null,
    notes: "USB-C"
  },
  {
    id: "item-011",
    name: "筆記本",
    category: "書籍文具",
    quantity: 5,
    unit: "本",
    purchaseDate: "2024-08-03",
    expiryDate: null,
    notes: "A5 大小"
  },
  {
    id: "item-012",
    name: "原子筆",
    category: "書籍文具",
    quantity: 12,
    unit: "支",
    purchaseDate: "2024-07-25",
    expiryDate: null,
    notes: "黑色墨"
  },
  {
    id: "item-013",
    name: "便簽紙",
    category: "書籍文具",
    quantity: 8,
    unit: "本",
    purchaseDate: "2024-08-02",
    expiryDate: null,
    notes: "彩色"
  },
  {
    id: "item-014",
    name: "膠帶",
    category: "其他",
    quantity: 2,
    unit: "卷",
    purchaseDate: "2024-07-30",
    expiryDate: null,
    notes: "24mm寬"
  },
  {
    id: "item-015",
    name: "藥箱",
    category: "其他",
    quantity: 1,
    unit: "個",
    purchaseDate: "2024-06-01",
    expiryDate: null,
    notes: "家用急救"
  },
  {
    id: "item-016",
    name: "洗手液",
    category: "日用清潔",
    quantity: 1,
    unit: "瓶",
    purchaseDate: "2024-08-08",
    expiryDate: "2024-08-15",
    notes: "500ml"
  },
  {
    id: "item-017",
    name: "牙膏",
    category: "日用清潔",
    quantity: 3,
    unit: "條",
    purchaseDate: "2024-07-15",
    expiryDate: "2025-07-15",
    notes: "薄荷味"
  },
  {
    id: "item-018",
    name: "咖啡",
    category: "食品飲料",
    quantity: 1,
    unit: "包",
    purchaseDate: "2024-07-20",
    expiryDate: "2025-01-20",
    notes: "250g"
  },
  {
    id: "item-019",
    name: "茶葉",
    category: "食品飲料",
    quantity: 2,
    unit: "盒",
    purchaseDate: "2024-08-01",
    expiryDate: "2026-08-01",
    notes: "烏龍茶"
  },
  {
    id: "item-020",
    name: "餅乾",
    category: "食品飲料",
    quantity: 3,
    unit: "盒",
    purchaseDate: "2024-08-05",
    expiryDate: "2024-11-05",
    notes: "巧克力口味"
  }
];

// 分類配置
const categories = [
  { id: "food", name: "食品飲料", icon: "🍎" },
  { id: "daily", name: "日用清潔", icon: "🧹" },
  { id: "clothes", name: "衣服鞋帽", icon: "👕" },
  { id: "electronics", name: "家電電子", icon: "💡" },
  { id: "books", name: "書籍文具", icon: "📚" },
  { id: "other", name: "其他", icon: "📦" }
];

// 狀態配置
const statusConfig = {
  "in-stock": { label: "充足", icon: "✓", color: "var(--color-success)" },
  "low-stock": { label: "低庫存", icon: "⚠", color: "var(--color-warning)" },
  "need-purchase": { label: "待購", icon: "🛒", color: "var(--color-primary)" },
  "expired": { label: "已過期", icon: "✗", color: "var(--color-error)" }
};

// ============================================
// 庫存管理類
// ============================================
class InventoryManager {
  constructor() {
    this.items = [...inventoryData];
    this.filters = {
      categories: ["食品飲料", "日用清潔", "衣服鞋帽", "家電電子", "書籍文具", "其他"]
    };
  }
  
  // 新增物資
  addItem(data) {
    const newItem = {
      id: `item-${Date.now()}`,
      ...data,
      status: this.calculateStatus(data)
    };
    this.items.push(newItem);
    return newItem;
  }
  
  // 編輯物資
  updateItem(id, data) {
    const index = this.items.findIndex(item => item.id === id);
    if (index !== -1) {
      this.items[index] = {
        ...this.items[index],
        ...data,
        status: this.calculateStatus({ ...this.items[index], ...data })
      };
      return this.items[index];
    }
  }
  
  // 刪除物資
  deleteItem(id) {
    this.items = this.items.filter(item => item.id !== id);
  }
  
  // 計算物資狀態
  calculateStatus(item) {
    if (item.expiryDate && new Date(item.expiryDate) < new Date()) {
      return "expired";
    }
    if (item.quantity <= 3) {
      return "low-stock";
    }
    return "in-stock";
  }
  
  // 獲取篩選後的物資
  getFilteredItems() {
    return this.items.filter(item =>
      this.filters.categories.includes(item.category)
    );
  }
  
  // 設定分類篩選
  setFilters(categories) {
    this.filters.categories = categories;
  }
  
  // 搜尋物資
  searchItems(query) {
    return this.items.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
    );
  }
  
  // 獲取統計數據
  getStats() {
    const filtered = this.getFilteredItems();
    return {
      total: filtered.length,
      byCategory: this.countByCategory(filtered),
      byStatus: this.countByStatus(filtered),
      lowStock: filtered.filter(item => item.status === "low-stock").length,
      expired: filtered.filter(item => item.status === "expired").length
    };
  }
  
  countByCategory(items) {
    const result = {};
    categories.forEach(cat => {
      result[cat.name] = items.filter(item => item.category === cat.name).length;
    });
    return result;
  }
  
  countByStatus(items) {
    return {
      "in-stock": items.filter(item => item.status === "in-stock").length,
      "low-stock": items.filter(item => item.status === "low-stock").length,
      "expired": items.filter(item => item.status === "expired").length
    };
  }
}

// ============================================
// UI 控制類
// ============================================
class UIController {
  constructor(manager) {
    this.manager = manager;
    this.init();
  }
  
  init() {
    this.cacheDOM();
    this.bindEvents();
    this.render();
  }
  
  cacheDOM() {
    this.statsGrid = document.getElementById('stats-grid');
    this.inventoryList = document.getElementById('inventory-list');
    this.modal = document.getElementById('item-modal');
    this.itemForm = document.getElementById('item-form');
    this.categoryFilter = document.querySelector('.category-filter');
    this.sidebar = document.querySelector('.sidebar');
    this.menuBtn = document.querySelector('.header__menu-btn');
    this.sidebarCloseBtn = document.querySelector('.sidebar__close');
    this.modalOverlay = document.querySelector('.modal__overlay');
    this.modalClose = document.querySelector('.modal__close');
    this.modalCancel = document.getElementById('modal-cancel');
  }
  
  bindEvents() {
    // 篩選事件
    this.categoryFilter.addEventListener('change', (e) => {
      this.handleFilterChange(e);
    });
    
    // 表單提交
    this.itemForm.addEventListener('submit', (e) => {
      this.handleFormSubmit(e);
    });
    
    // 刪除和編輯按鈕（事件委託）
    this.inventoryList.addEventListener('click', (e) => {
      this.handleListAction(e);
    });
    
    // 菜單切換
    this.menuBtn.addEventListener('click', () => {
      this.toggleSidebar();
    });
    
    this.sidebarCloseBtn.addEventListener('click', () => {
      this.closeSidebar();
    });
    
    // 模式對話框事件
    this.modalOverlay.addEventListener('click', () => {
      this.closeModal();
    });
    
    this.modalClose.addEventListener('click', () => {
      this.closeModal();
    });
    
    this.modalCancel.addEventListener('click', () => {
      this.closeModal();
    });
    
    // Esc 關閉模式對話框
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.classList.contains('is-open')) {
        this.closeModal();
      }
    });
  }
  
  handleFilterChange(e) {
    const allCheckbox = this.categoryFilter.querySelector('input[value="all"]');
    const otherCheckboxes = Array.from(this.categoryFilter.querySelectorAll('input:not([value="all"])'));
    
    if (e.target === allCheckbox) {
      // 如果點擊「全部」
      if (allCheckbox.checked) {
        otherCheckboxes.forEach(cb => cb.checked = false);
        this.manager.setFilters(categories.map(c => c.name));
      }
    } else {
      // 如果點擊其他選項
      allCheckbox.checked = false;
      const checked = otherCheckboxes
        .filter(cb => cb.checked)
        .map(cb => {
          // 對應選項值到分類名稱
          const mapping = {
            'food': '食品飲料',
            'daily': '日用清潔',
            'clothes': '衣服鞋帽',
            'electronics': '家電電子',
            'books': '書籍文具',
            'other': '其他'
          };
          return mapping[cb.value];
        });
      
      this.manager.setFilters(checked.length > 0 ? checked : categories.map(c => c.name));
    }
    
    this.render();
  }
  
  handleFormSubmit(e) {
    e.preventDefault();
    const formData = new FormData(this.itemForm);
    const itemData = {
      name: formData.get('item-name'),
      category: formData.get('item-category'),
      quantity: parseInt(formData.get('item-quantity')),
      unit: formData.get('item-unit'),
      expiryDate: formData.get('item-expiry') || null,
      notes: formData.get('item-notes'),
      purchaseDate: new Date().toISOString().split('T')[0]
    };
    
    this.manager.addItem(itemData);
    this.itemForm.reset();
    this.closeModal();
    this.render();
  }
  
  handleListAction(e) {
    const btn = e.target.closest('.btn-icon');
    if (!btn) return;
    
    const item = btn.closest('.inventory-item');
    const itemId = item.dataset.id;
    
    if (btn.textContent === '✕') {
      this.manager.deleteItem(itemId);
      this.render();
    } else if (btn.textContent === '✎') {
      console.log('Edit item:', itemId);
    }
  }
  
  toggleSidebar() {
    this.sidebar.classList.toggle('is-open');
  }
  
  closeSidebar() {
    this.sidebar.classList.remove('is-open');
  }
  
  openModal() {
    this.modal.classList.add('is-open');
    this.modal.setAttribute('aria-hidden', 'false');
  }
  
  closeModal() {
    this.modal.classList.remove('is-open');
    this.modal.setAttribute('aria-hidden', 'true');
  }
  
  // 渲染所有內容
  render() {
    this.renderStats();
    this.renderInventoryList();
    this.updateFilterCounts();
  }
  
  renderStats() {
    const stats = this.manager.getStats();
    const totalCount = this.manager.items.length;
    
    const cards = [
      { 
        className: 'stat-card--total',
        title: '總物資數', 
        value: totalCount, 
        subtitle: '已分類整理' 
      },
      { 
        className: 'stat-card--categories',
        title: '分類數', 
        value: Object.values(stats.byCategory).filter(v => v > 0).length, 
        subtitle: '活躍分類' 
      },
      { 
        className: 'stat-card--low-stock',
        title: '低庫存', 
        value: stats.lowStock, 
        subtitle: '需要補充' 
      },
      { 
        className: 'stat-card--expired',
        title: '已過期', 
        value: stats.expired, 
        subtitle: '待清理' 
      }
    ];
    
    this.statsGrid.innerHTML = cards.map(card => `
      <div class="stat-card ${card.className}">
        <h3 class="stat-card__title">${card.title}</h3>
        <div class="stat-card__value">${card.value}</div>
        <p class="stat-card__subtitle">${card.subtitle}</p>
      </div>
    `).join('');
  }
  
  renderInventoryList() {
    const items = this.manager.getFilteredItems();
    
    if (items.length === 0) {
      this.inventoryList.innerHTML = '<p style="text-align: center; color: var(--color-text-secondary); padding: 2rem;">無物資</p>';
      return;
    }
    
    this.inventoryList.innerHTML = items.map(item => {
      const status = statusConfig[item.status] || statusConfig['in-stock'];
      return `
        <div class="inventory-item" data-id="${item.id}" data-status="${item.status}" role="listitem">
          <div class="inventory-item__left">
            <div class="inventory-item__status-badge" title="${status.label}">${status.icon}</div>
          </div>
          <div class="inventory-item__content">
            <h3 class="inventory-item__name">${item.name}</h3>
            <div class="inventory-item__meta">
              <span class="inventory-item__category">${item.category}</span>
              <span class="inventory-item__quantity">${item.quantity} ${item.unit}</span>
            </div>
            <p class="inventory-item__expiry">
              有效期：${item.expiryDate || '無限期'}
            </p>
            ${item.notes ? `<p class="inventory-item__notes" style="font-size: 12px; color: #999; margin-top: 4px;">備註：${item.notes}</p>` : ''}
          </div>
          <div class="inventory-item__actions">
            <button class="btn-icon" aria-label="編輯">✎</button>
            <button class="btn-icon" aria-label="刪除">✕</button>
          </div>
        </div>
      `;
    }).join('');
  }
  
  updateFilterCounts() {
    const checkboxes = Array.from(this.categoryFilter.querySelectorAll('input'));
    const mapping = {
      'all': null,
      'food': '食品飲料',
      'daily': '日用清潔',
      'clothes': '衣服鞋帽',
      'electronics': '家電電子',
      'books': '書籍文具',
      'other': '其他'
    };
    
    checkboxes.forEach(cb => {
      const categoryName = mapping[cb.value];
      const countSpan = cb.closest('.filter-item').querySelector('.filter-count');
      
      if (categoryName === null) {
        countSpan.textContent = `(${this.manager.items.length})`;
      } else {
        const count = this.manager.items.filter(item => item.category === categoryName).length;
        countSpan.textContent = `(${count})`;
      }
    });
  }
}

// ============================================
// 應用程式初始化
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  const manager = new InventoryManager();
  const ui = new UIController(manager);
  
  // 暴露到全局以供調試
  window.app = { manager, ui };
  
  console.log('✅ 應用程式已初始化');
});
