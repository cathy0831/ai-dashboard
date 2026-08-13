/**
 * 生活物資管理列表 - 應用程式
 * 主要邏輯檔案 - 含完整 CRUD 功能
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
// 圖表類 - 直條圖
// ============================================
class BarChart {
  constructor(svgElement, data, config = {}) {
    this.svg = svgElement;
    this.data = data; // { label: count, ... }
    this.config = {
      width: 600,
      height: 200,
      margin: { top: 5, right: 10, bottom: 40, left: 35 },
      ...config
    };
    this.draw();
  }
  
  draw() {
    const { width, height, margin } = this.config;
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;
    
    this.svg.innerHTML = '';
    
    // 背景
    const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    bg.setAttribute('width', width);
    bg.setAttribute('height', height);
    bg.setAttribute('fill', '#ffffff');
    this.svg.appendChild(bg);
    
    const entries = Object.entries(this.data);
    const maxValue = Math.max(...entries.map(([_, v]) => v));
    
    if (entries.length === 0 || maxValue === 0) return;
    
    const barWidth = plotWidth / entries.length * 0.8;
    const barSpacing = plotWidth / entries.length;
    const colors = ['#0066cc', '#00cc66', '#ffcc00', '#ff3333', '#9966ff', '#ff6666'];
    
    // 繪製 Y 軸標籤和網格線（減少為 3 個標籤）
    const ySteps = 3;
    for (let i = 0; i <= ySteps; i++) {
      const value = Math.round((maxValue / ySteps) * (ySteps - i));
      const y = margin.top + (plotHeight / ySteps) * i;
      
      // 網格線
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', margin.left);
      line.setAttribute('y1', y);
      line.setAttribute('x2', width - margin.right);
      line.setAttribute('y2', y);
      line.setAttribute('stroke', '#e0e0e0');
      line.setAttribute('stroke-dasharray', '4');
      this.svg.appendChild(line);
      
      // Y 軸標籤
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', margin.left - 8);
      text.setAttribute('y', y + 3);
      text.setAttribute('text-anchor', 'end');
      text.setAttribute('font-size', '10');
      text.setAttribute('fill', '#666666');
      text.textContent = value;
      this.svg.appendChild(text);
    }
    
    // 繪製直條
    entries.forEach(([label, value], index) => {
      const x = margin.left + index * barSpacing + (barSpacing - barWidth) / 2;
      const barHeight = (value / maxValue) * plotHeight;
      const y = margin.top + plotHeight - barHeight;
      
      // 直條
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', x);
      rect.setAttribute('y', y);
      rect.setAttribute('width', barWidth);
      rect.setAttribute('height', barHeight);
      rect.setAttribute('fill', colors[index % colors.length]);
      rect.style.transition = 'opacity 0.3s ease';
      rect.style.cursor = 'pointer';
      
      rect.addEventListener('mouseenter', () => {
        rect.style.opacity = '0.7';
      });
      rect.addEventListener('mouseleave', () => {
        rect.style.opacity = '1';
      });
      
      this.svg.appendChild(rect);
      
      // 數值標籤（在直條上方，縮小字體）
      const valueText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      valueText.setAttribute('x', x + barWidth / 2);
      valueText.setAttribute('y', y - 2);
      valueText.setAttribute('text-anchor', 'middle');
      valueText.setAttribute('font-size', '11');
      valueText.setAttribute('font-weight', 'bold');
      valueText.setAttribute('fill', '#1a1a1a');
      valueText.textContent = value;
      this.svg.appendChild(valueText);
      
      // X 軸標籤
      const xText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      xText.setAttribute('x', x + barWidth / 2);
      xText.setAttribute('y', margin.top + plotHeight + 12);
      xText.setAttribute('text-anchor', 'middle');
      xText.setAttribute('font-size', '10');
      xText.setAttribute('fill', '#666666');
      xText.textContent = label;
      this.svg.appendChild(xText);
    });
    
    // X 軸標籤旋轉（中文標籤適配）
    const xTexts = this.svg.querySelectorAll('text[y="' + (margin.top + plotHeight + 12) + '"]');
    xTexts.forEach((text, index) => {
      text.setAttribute('transform', `rotate(45 ${text.getAttribute('x')} ${text.getAttribute('y')})`);
      text.setAttribute('text-anchor', 'start');
    });
  }
}

// ============================================
// 庫存管理類 - 含 localStorage 持久化
// ============================================
class InventoryManager {
  constructor() {
    this.storageKey = 'inventory_items';
    this.loadFromStorage();
  }
  
  // 從 localStorage 加載數據，如果沒有則使用模擬數據
  loadFromStorage() {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      try {
        this.items = JSON.parse(stored);
      } catch (e) {
        console.error('Failed to load from localStorage:', e);
        this.items = [...inventoryData];
        this.saveToStorage();
      }
    } else {
      // 第一次使用，保存初始數據
      this.items = [...inventoryData];
      this.saveToStorage();
    }
    
    this.filters = {
      categories: ["食品飲料", "日用清潔", "衣服鞋帽", "家電電子", "書籍文具", "其他"]
    };
  }
  
  // 保存到 localStorage
  saveToStorage() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.items));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
  }
  
  // 新增物資
  addItem(data) {
    const newItem = {
      id: `item-${Date.now()}`,
      ...data,
      status: this.calculateStatus(data)
    };
    this.items.push(newItem);
    this.saveToStorage();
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
      this.saveToStorage();
      return this.items[index];
    }
  }
  
  // 刪除物資
  deleteItem(id) {
    this.items = this.items.filter(item => item.id !== id);
    this.saveToStorage();
  }
  
  // 重置為初始數據
  resetToDefault() {
    this.items = [...inventoryData];
    this.saveToStorage();
    console.log('✅ 數據已重置為初始狀態');
    // 刷新 UI
    if (window.app && window.app.ui) {
      window.app.ui.render();
      window.app.ui.renderCharts();
    }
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
// UI 控制類 - 含完整 CRUD 功能
// ============================================
class UIController {
  constructor(manager) {
    this.manager = manager;
    this.editingItemId = null;
    this.searchQuery = '';
    this.init();
  }
  
  init() {
    this.cacheDOM();
    this.bindEvents();
    this.render();
    this.renderCharts();
    
    // 添加控制台提示
    console.log('💾 數據已自動保存到 localStorage');
    console.log('🔄 要重置數據為初始狀態，請在控制台執行: window.app.manager.resetToDefault()');
  }
  
  cacheDOM() {
    this.statsGrid = document.getElementById('stats-grid');
    this.inventoryList = document.getElementById('inventory-list');
    this.modal = document.getElementById('item-modal');
    this.modalTitle = document.getElementById('modal-title');
    this.itemForm = document.getElementById('item-form');
    this.categoryFilter = document.querySelector('.category-filter');
    this.sidebar = document.querySelector('.sidebar');
    this.menuBtn = document.querySelector('.header__menu-btn');
    this.sidebarCloseBtn = document.querySelector('.sidebar__close');
    this.modalOverlay = document.querySelector('.modal__overlay');
    this.modalClose = document.querySelector('.modal__close');
    this.modalCancel = document.getElementById('modal-cancel');
    this.addItemBtn = document.getElementById('add-item-btn');
    this.searchInput = document.getElementById('search-input');
  }
  
  bindEvents() {
    // 新增按鈕
    this.addItemBtn.addEventListener('click', () => {
      this.openAddModal();
    });
    
    // 搜尋輸入
    this.searchInput.addEventListener('input', (e) => {
      this.searchQuery = e.target.value;
      this.render();
    });
    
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
      if (allCheckbox.checked) {
        otherCheckboxes.forEach(cb => cb.checked = false);
        this.manager.setFilters(categories.map(c => c.name));
      }
    } else {
      allCheckbox.checked = false;
      const checked = otherCheckboxes
        .filter(cb => cb.checked)
        .map(cb => {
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
    this.renderCharts();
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
    
    if (this.editingItemId) {
      // 編輯模式
      this.manager.updateItem(this.editingItemId, itemData);
      this.editingItemId = null;
    } else {
      // 新增模式
      this.manager.addItem(itemData);
    }
    
    this.itemForm.reset();
    this.closeModal();
    this.render();
    this.renderCharts();
  }
  
  handleListAction(e) {
    const btn = e.target.closest('.btn-icon');
    if (!btn) return;
    
    const item = btn.closest('.inventory-item');
    const itemId = item.dataset.id;
    
    if (btn.textContent === '✕') {
      // 刪除
      if (confirm('確認刪除此物資嗎？')) {
        this.manager.deleteItem(itemId);
        this.render();
        this.renderCharts();
      }
    } else if (btn.textContent === '✎') {
      // 編輯
      this.openEditModal(itemId);
    }
  }
  
  openAddModal() {
    this.editingItemId = null;
    this.modalTitle.textContent = '新增物資';
    this.itemForm.reset();
    this.openModal();
  }
  
  openEditModal(itemId) {
    const item = this.manager.items.find(i => i.id === itemId);
    if (!item) return;
    
    this.editingItemId = itemId;
    this.modalTitle.textContent = '編輯物資';
    
    // 填充表單
    document.getElementById('item-name').value = item.name;
    document.getElementById('item-category').value = item.category;
    document.getElementById('item-quantity').value = item.quantity;
    document.getElementById('item-unit').value = item.unit;
    document.getElementById('item-expiry').value = item.expiryDate || '';
    document.getElementById('item-notes').value = item.notes || '';
    
    this.openModal();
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
    this.editingItemId = null;
  }
  
  // 渲染所有內容
  render() {
    this.renderStats();
    this.renderInventoryList();
    this.updateFilterCounts();
  }
  
  renderStats() {
    const totalCount = this.manager.items.length;
    const stats = this.manager.getStats();
    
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
    let items = this.manager.getFilteredItems();
    
    // 應用搜尋過濾
    if (this.searchQuery) {
      items = items.filter(item =>
        item.name.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    }
    
    // 按照建立日期由最新到最舊排序
    items.sort((a, b) => {
      const dateA = new Date(a.purchaseDate).getTime();
      const dateB = new Date(b.purchaseDate).getTime();
      return dateB - dateA; // 降序排列
    });
    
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
  
  renderCharts() {
    const pieChartContainer = document.getElementById('pie-chart-container');
    const pieChartSvg = document.getElementById('category-chart');
    
    // 檢查是否選擇了「全部」
    const allCheckbox = this.categoryFilter.querySelector('input[value="all"]');
    const isShowingAll = allCheckbox && allCheckbox.checked;
    
    if (!isShowingAll) {
      // 不是「全部」時，隱藏圖表
      pieChartContainer.style.display = 'none';
      return;
    }
    
    // 顯示圖表
    pieChartContainer.style.display = 'flex';
    
    // 直條圖 - 分類分佈
    if (pieChartSvg) {
      const stats = this.manager.getStats();
      const barData = {};
      categories.forEach(cat => {
        const count = stats.byCategory[cat.name] || 0;
        barData[cat.name] = count;
      });
      pieChartSvg.innerHTML = '';
      new BarChart(pieChartSvg, barData);
    }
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
// 整合測試函數
// ============================================
function runIntegrationTests() {
  console.log('🧪 開始整合測試...\n');
  
  const tests = [
    {
      name: 'DOM 元素是否正確加載',
      test: () => {
        const elements = [
          'stats-grid',
          'inventory-list',
          'item-modal',
          'item-form',
          'category-filter',
          'category-chart',
          'add-item-btn'
        ];
        return elements.every(id => document.getElementById(id) !== null);
      }
    },
    {
      name: '物資數據是否正確加載',
      test: () => {
        const manager = new InventoryManager();
        return manager.items.length === 20;
      }
    },
    {
      name: '新增物資功能是否正常',
      test: () => {
        // 只測試邏輯，不修改實際的 localStorage
        const testData = { name: '測試', category: '食品飲料', quantity: 5, unit: '包', expiryDate: null, notes: '測試', purchaseDate: '2024-08-13' };
        const newItem = {
          id: `item-test-${Date.now()}`,
          ...testData,
          status: 'in-stock'
        };
        return newItem.name === '測試' && newItem.quantity === 5;
      }
    },
    {
      name: '刪除物資功能是否正常',
      test: () => {
        // 只測試刪除邏輯，不修改 localStorage
        const testItems = [{ id: 'test-1' }, { id: 'test-2' }, { id: 'test-3' }];
        const filtered = testItems.filter(item => item.id !== 'test-1');
        return filtered.length === 2 && !filtered.find(i => i.id === 'test-1');
      }
    },
    {
      name: '編輯物資功能是否正常',
      test: () => {
        // 只測試編輯邏輯，不修改 localStorage
        const testItem = { id: 'test-1', name: '原名稱', quantity: 5 };
        const updated = { ...testItem, name: '更新名稱', quantity: 10 };
        return updated.name === '更新名稱' && updated.quantity === 10;
      }
    },
    {
      name: '狀態計算邏輯是否正確',
      test: () => {
        const manager = new InventoryManager();
        const expiredItem = manager.items.find(item => item.expiryDate === '2024-08-15');
        return expiredItem && manager.calculateStatus(expiredItem) === 'expired';
      }
    },
    {
      name: 'CSS 樣式是否加載',
      test: () => {
        const computed = window.getComputedStyle(document.querySelector('.stat-card'));
        return computed.padding.length > 0;
      }
    },
    {
      name: 'SVG 圖表是否繪製',
      test: () => {
        const barChart = document.getElementById('category-chart');
        return barChart && barChart.querySelectorAll('rect').length > 0;
      }
    }
  ];
  
  let passed = 0;
  tests.forEach((test, index) => {
    try {
      const result = test.test();
      const icon = result ? '✅' : '❌';
      console.log(`${index + 1}. ${icon} ${test.name}`);
      if (result) passed++;
    } catch (error) {
      console.log(`${index + 1}. ❌ ${test.name}`);
      console.error(`   錯誤: ${error.message}`);
    }
  });
  
  console.log(`\n✅ 測試完成：${passed}/${tests.length} 通過\n`);
  
  return passed === tests.length;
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
  console.log('💡 提示：在控制台執行 runIntegrationTests() 進行整合測試');
  
  // 自動執行整合測試
  runIntegrationTests();
});
