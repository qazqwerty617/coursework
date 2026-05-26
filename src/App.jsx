import { useState, useEffect } from 'react';
import { 
  initialCategories, 
  initialFeatures, 
  initialProducts, 
  initialRatings 
} from './mockData';

function App() {
  // Стан
  
  // Активна вкладка
  const [activeTab, setActiveTab] = useState('matrix');
  
  // Завантаження даних
  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('compare_categories');
    return saved ? JSON.parse(saved) : initialCategories;
  });

  const [features, setFeatures] = useState(() => {
    const saved = localStorage.getItem('compare_features');
    return saved ? JSON.parse(saved) : initialFeatures;
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('compare_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [ratings, setRatings] = useState(() => {
    const saved = localStorage.getItem('compare_ratings');
    return saved ? JSON.parse(saved) : initialRatings;
  });

  // Категорія
  const [currentCategoryId, setCurrentCategoryId] = useState(() => {
    const saved = localStorage.getItem('compare_current_category_id');
    return saved ? JSON.parse(saved) : (initialCategories[0]?.id || '');
  });

  // Продукт для оцінювання
  const [selectedProductId, setSelectedProductId] = useState('');

  // Модалки
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isFeatureModalOpen, setIsFeatureModalOpen] = useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Поля форм
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryDesc, setNewCategoryDesc] = useState('');

  const [newFeatureName, setNewFeatureName] = useState('');
  const [newFeatureDesc, setNewFeatureDesc] = useState('');
  const [newFeatureParentId, setNewFeatureParentId] = useState('');

  const [newProductName, setNewProductName] = useState('');
  const [newProductDesc, setNewProductDesc] = useState('');

  // Продукти для Gap-аналізу
  const [gapProductA, setGapProductA] = useState('');
  const [gapProductB, setGapProductB] = useState('');

  // Підсвічування таблиці
  const [matrixHighlight, setMatrixHighlight] = useState('all');

  // Синхронізація з localStorage
  useEffect(() => {
    localStorage.setItem('compare_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('compare_features', JSON.stringify(features));
  }, [features]);

  useEffect(() => {
    localStorage.setItem('compare_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('compare_ratings', JSON.stringify(ratings));
  }, [ratings]);

  useEffect(() => {
    localStorage.setItem('compare_current_category_id', JSON.stringify(currentCategoryId));
    
    const catProducts = products.filter(p => p.categoryId === currentCategoryId);
    if (catProducts.length > 0) {
      setSelectedProductId(catProducts[0].id);
      setGapProductA(catProducts[0].id);
      setGapProductB(catProducts[1]?.id || '');
    } else {
      setSelectedProductId('');
      setGapProductA('');
      setGapProductB('');
    }
  }, [currentCategoryId, products]);

  useEffect(() => {
    if (!selectedProductId && currentCategoryId) {
      const catProducts = products.filter(p => p.categoryId === currentCategoryId);
      if (catProducts.length > 0) {
        setSelectedProductId(catProducts[0].id);
      }
    }
    if (!gapProductA && currentCategoryId) {
      const catProducts = products.filter(p => p.categoryId === currentCategoryId);
      if (catProducts.length > 0) {
        setGapProductA(catProducts[0].id);
        setGapProductB(catProducts[1]?.id || '');
      }
    }
  }, [products, currentCategoryId]);

  // Робота з деревом

  const getOrderedFeatures = (allFeatures, catId) => {
    const categoryFeatures = allFeatures.filter(f => f.categoryId === catId);
    const result = [];

    const traverse = (parentId, depth) => {
      
      const levelNodes = categoryFeatures.filter(f => f.parentId === parentId);
      
      levelNodes.forEach(node => {
        result.push({ ...node, depth });
        
        traverse(node.id, depth + 1);
      });
    };

    traverse(null, 0);
    return result;
  };

  const orderedCategoryFeatures = getOrderedFeatures(features, currentCategoryId);
  const categoryProducts = products.filter(p => p.categoryId === currentCategoryId);

  // CRUD
  
  // Додати категорію
  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    const newId = newCategoryName.toLowerCase().replace(/[^a-z0-9]/g, '_') + '_' + Date.now();
    const newCat = {
      id: newId,
      name: newCategoryName,
      description: newCategoryDesc
    };

    setCategories([...categories, newCat]);
    setCurrentCategoryId(newId);
    
    // Очистити форму
    setNewCategoryName('');
    setNewCategoryDesc('');
    setIsCategoryModalOpen(false);
  };

  // Видалити категорію
  const handleDeleteCategory = (catId) => {
    if (!window.confirm("Ви впевнені, що хочете видалити цю категорію? Усі продукти та фічі цієї категорії також будуть видалені!")) return;
    
    setCategories(categories.filter(c => c.id !== catId));
    setFeatures(features.filter(f => f.categoryId !== catId));
    setProducts(products.filter(p => p.categoryId !== catId));

    const remaining = categories.filter(c => c.id !== catId);
    if (remaining.length > 0) {
      setCurrentCategoryId(remaining[0].id);
    } else {
      setCurrentCategoryId('');
    }
  };

  // Додати фічу
  const handleAddFeature = (e) => {
    e.preventDefault();
    if (!newFeatureName.trim()) return;

    const newId = 'feature_' + Date.now();
    const newFeat = {
      id: newId,
      categoryId: currentCategoryId,
      name: newFeatureName,
      description: newFeatureDesc,
      parentId: newFeatureParentId === "" ? null : newFeatureParentId
    };

    setFeatures([...features, newFeat]);
    
    // Очистити форму
    setNewFeatureName('');
    setNewFeatureDesc('');
    setNewFeatureParentId('');
    setIsFeatureModalOpen(false);
  };

  // Видалити фічу
  const handleDeleteFeature = (featureId) => {
    if (!window.confirm("Видалити цю характеристику? Якщо вона має вкладені підхарактеристики, вони також будуть видалені.")) return;

    const getIdsToDelete = (id) => {
      let ids = [id];
      const children = features.filter(f => f.parentId === id);
      children.forEach(c => {
        ids = [...ids, ...getIdsToDelete(c.id)];
      });
      return ids;
    };

    const idsToDelete = getIdsToDelete(featureId);
    setFeatures(features.filter(f => !idsToDelete.includes(f.id)));

    const newRatings = { ...ratings };
    Object.keys(newRatings).forEach(key => {
      const parts = key.split('_');
      
      const featId = parts.slice(1).join('_');
      if (idsToDelete.includes(featId)) {
        delete newRatings[key];
      }
    });
    setRatings(newRatings);
  };

  // Додати продукт
  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProductName.trim()) return;

    const newId = 'prod_' + Date.now();
    const newProd = {
      id: newId,
      categoryId: currentCategoryId,
      name: newProductName,
      description: newProductDesc
    };

    setProducts([...products, newProd]);
    setSelectedProductId(newId);
    
    // Очистити форму
    setNewProductName('');
    setNewProductDesc('');
    setIsProductModalOpen(false);
  };

  // Видалити продукт
  const handleDeleteProduct = (prodId) => {
    if (!window.confirm("Ви дійсно хочете видалити цей продукт та всі його оцінки?")) return;
    
    setProducts(products.filter(p => p.id !== prodId));

    const newRatings = { ...ratings };
    Object.keys(newRatings).forEach(key => {
      if (key.startsWith(prodId + '_')) {
        delete newRatings[key];
      }
    });
    setRatings(newRatings);

    const remaining = products.filter(p => p.id !== prodId && p.categoryId === currentCategoryId);
    if (remaining.length > 0) {
      setSelectedProductId(remaining[0].id);
    } else {
      setSelectedProductId('');
    }
  };

  // Оновити оцінку
  const handleRatingChange = (prodId, featId, score, comment) => {
    const key = `${prodId}_${featId}`;
    setRatings(prev => ({
      ...prev,
      [key]: {
        score: score,
        comment: comment !== undefined ? comment : (prev[key]?.comment || '')
      }
    }));
  };

  // Імпорт/експорт JSON
  const exportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(
      JSON.stringify({ categories, features, products, ratings })
    );
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "comparison_matrix_data.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importData = (e) => {
    const fileReader = new FileReader();
    if (e.target.files.length === 0) return;
    fileReader.readAsText(e.target.files[0], "UTF-8");
    fileReader.onload = e => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (parsed.categories && parsed.features && parsed.products && parsed.ratings) {
          setCategories(parsed.categories);
          setFeatures(parsed.features);
          setProducts(parsed.products);
          setRatings(parsed.ratings);
          if (parsed.categories.length > 0) {
            setCurrentCategoryId(parsed.categories[0].id);
          }
          alert("Дані успішно імпортовано!");
        } else {
          alert("Невірний формат файлу конфігурації.");
        }
      } catch (err) {
        alert("Помилка при читанні файлу JSON.");
      }
    };
  };

  const resetToDefault = () => {
    if (window.confirm("Увага! Усі ваші зміни будуть видалені, а додаток повернеться до початкових демонстраційних даних. Продовжити?")) {
      localStorage.clear();
      setCategories(initialCategories);
      setFeatures(initialFeatures);
      setProducts(initialProducts);
      setRatings(initialRatings);
      setCurrentCategoryId(initialCategories[0].id);
      setSelectedProductId('');
    }
  };

  // Словник оцінок
  const ratingTexts = {
    0: { label: "Відсутня", class: "badge-0" },
    1: { label: "Слабка", class: "badge-1" },
    2: { label: "Часткова", class: "badge-2" },
    3: { label: "Добра", class: "badge-3" },
    4: { label: "Відмінна", class: "badge-4" }
  };

  const getRating = (prodId, featId) => {
    return ratings[`${prodId}_${featId}`] || { score: 0, comment: '' };
  };

  // Аналітичні функції
  
  // Ринкові ніші
  const getMissingFeaturesInAll = () => {
    return orderedCategoryFeatures.filter(f => {
      
      const hasChildren = features.some(child => child.parentId === f.id);
      if (hasChildren) return false;

      return categoryProducts.every(p => getRating(p.id, f.id).score === 0);
    });
  };

  // Слабкі фічі
  const getWeakFeaturesForProduct = (prodId) => {
    return orderedCategoryFeatures.filter(f => {
      const hasChildren = features.some(child => child.parentId === f.id);
      if (hasChildren) return false;

      const score = getRating(prodId, f.id).score;
      return score <= 1; // Відсутня або слабка підтримка
    });
  };

  // Переваги конкурентів
  const getCompetitorAdvantages = (prodAId, prodBId) => {
    if (!prodAId || !prodBId) return [];
    return orderedCategoryFeatures.filter(f => {
      const hasChildren = features.some(child => child.parentId === f.id);
      if (hasChildren) return false;

      const scoreA = getRating(prodAId, f.id).score;
      const scoreB = getRating(prodBId, f.id).score;
      return scoreB >= 3 && scoreA <= 1;
    });
  };

  // Звіт
  const generateAnalyticalReport = () => {
    if (categoryProducts.length < 2) {
      return "Додайте щонайменше два продукти до цієї категорії для проведення порівняльного аналізу.";
    }

    let report = [];
    const missingInAll = getMissingFeaturesInAll();
    const currentCategory = categories.find(c => c.id === currentCategoryId);

    report.push(`Аналіз ринку у категорії "${currentCategory?.name || ''}":\n`);

    if (missingInAll.length > 0) {
      report.push(`За результатами аналізу виявлено вільну ринкову нішу. Жоден із порівнюваних продуктів не реалізує такі функції: ${missingInAll.map(f => f.name).join(', ')}. Це вказує на потенційну область для розвитку нових програмних рішень.\n`);
    } else {
      report.push(`Аналіз показав, що ринок є зрілим: всі базові та додаткові вимоги підтримуються принаймні одним із представлених продуктів.\n`);
    }

    const leafFeatures = orderedCategoryFeatures.filter(f => !features.some(child => child.parentId === f.id));
    
    if (leafFeatures.length > 0) {
      let leader = null;
      let maxAvg = -1;
      let productScores = [];

      categoryProducts.forEach(p => {
        let totalScore = 0;
        leafFeatures.forEach(lf => {
          totalScore += getRating(p.id, lf.id).score;
        });
        const avg = totalScore / leafFeatures.length;
        productScores.push({ name: p.name, avg: avg.toFixed(2), total: totalScore });
        if (avg > maxAvg) {
          maxAvg = avg;
          leader = p;
        }
      });

      report.push(`Показники підтримки функціональних можливостей (середній бал із 4.0 можливих):`);
      productScores.forEach(ps => {
        report.push(`- ${ps.name}: середня оцінка ${ps.avg} (загальна сума балів: ${ps.total})`);
      });
      report.push("");

      if (leader) {
        report.push(`Функціональним лідером є продукт "${leader.name}" із показником відповідності вимогам близько ${(maxAvg * 25).toFixed(0)}% від максимального рівня.\n`);
      }
    }

    report.push(`Рекомендації щодо вдосконалення продуктів:`);
    categoryProducts.forEach(p => {
      const weak = getWeakFeaturesForProduct(p.id);
      if (weak.length > 0) {
        report.push(`- Для продукту "${p.name}" рекомендується звернути увагу на покращення реалізації наступних компонентів: ${weak.slice(0, 3).map(f => f.name).join(', ')}.`);
      } else {
        report.push(`- Продукт "${p.name}" демонструє достатній рівень реалізації всіх основних функцій.`);
      }
    });

    return report.join('\n');
  };

  // Рендеринг
  return (
    <div className="app-container">
      
      <aside className="sidebar">
        <div className="logo-section">
          <div className="logo-icon">C</div>
          <div className="logo-text">Compara</div>
          <span className="logo-badge">v1.2</span>
        </div>

        <div className="category-dropdown-container">
          <label className="category-select-label">Категорія порівняння</label>
          <select 
            className="category-select"
            value={currentCategoryId}
            onChange={(e) => setCurrentCategoryId(e.target.value)}
          >
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="nav-section">
          <div className="nav-group">
            <div className="nav-group-title">Інструменти</div>
            <ul className="nav-list">
              <li 
                className={`nav-item ${activeTab === 'matrix' ? 'active' : ''}`}
                onClick={() => setActiveTab('matrix')}
              >
                <span className="nav-item-icon">📊</span>
                Порівняльна матриця
              </li>
              <li 
                className={`nav-item ${activeTab === 'gap' ? 'active' : ''}`}
                onClick={() => setActiveTab('gap')}
              >
                <span className="nav-item-icon">🔍</span>
                Аналіз прогалин (Gaps)
              </li>
            </ul>
          </div>

          <div className="nav-group">
            <div className="nav-group-title">Конструктор</div>
            <ul className="nav-list">
              <li 
                className={`nav-item ${activeTab === 'schema' ? 'active' : ''}`}
                onClick={() => setActiveTab('schema')}
              >
                <span className="nav-item-icon">🌳</span>
                Ієрархія характеристик
              </li>
              <li 
                className={`nav-item ${activeTab === 'products' ? 'active' : ''}`}
                onClick={() => setActiveTab('products')}
              >
                <span className="nav-item-icon">⚙️</span>
                Оцінка та продукти
              </li>
            </ul>
          </div>

          <div className="nav-group" style={{ marginTop: 'auto' }}>
            <div className="nav-group-title">Робота з базою</div>
            <ul className="nav-list">
              <li className="nav-item" onClick={exportData}>
                <span className="nav-item-icon">📥</span>
                Експорт JSON
              </li>
              <li className="nav-item" style={{ position: 'relative' }}>
                <span className="nav-item-icon">📤</span>
                Імпорт JSON
                <input 
                  type="file" 
                  accept=".json"
                  onChange={importData}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    opacity: 0,
                    cursor: 'pointer'
                  }} 
                />
              </li>
              <li className="nav-item" onClick={resetToDefault} style={{ color: '#f87171' }}>
                <span className="nav-item-icon">♻️</span>
                Скинути все
              </li>
            </ul>
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="student-card">
            <div className="student-name">Студент: Криворучка К. С.</div>
            <div className="student-group">Група: ІПС-32, 3 курс</div>
            <div className="student-group" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Курсова робота</div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        
        <div className="header-container">
          <div className="title-area">
            <h1>
              {categories.find(c => c.id === currentCategoryId)?.name || 'Не вибрано категорію'}
            </h1>
            <p>
              {categories.find(c => c.id === currentCategoryId)?.description || 'Оберіть або створіть категорію для проведення порівняння.'}
            </p>
          </div>
          <div className="action-area">
            <button className="btn btn-secondary" onClick={() => setIsCategoryModalOpen(true)}>
              📁 Нова категорія
            </button>
            {currentCategoryId && (
              <>
                <button className="btn btn-secondary" onClick={() => setIsFeatureModalOpen(true)}>
                  ➕ Нова фіча
                </button>
                <button className="btn btn-primary" onClick={() => setIsProductModalOpen(true)}>
                  🚀 Новий продукт
                </button>
              </>
            )}
          </div>
        </div>

        {!currentCategoryId && (
          <div className="empty-state">
            <div className="empty-state-icon">📂</div>
            <h3>Категорій не знайдено</h3>
            <p>Створіть свою першу категорію товарів чи послуг, щоб розпочати аналіз.</p>
            <button className="btn btn-primary" onClick={() => setIsCategoryModalOpen(true)}>
              Створити категорію
            </button>
          </div>
        )}

        {currentCategoryId && activeTab === 'matrix' && (
          <div>
            {categoryProducts.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">📦</div>
                <h3>Немає продуктів у цій категорії</h3>
                <p>Додайте принаймні один продукт (програму, сервіс, товар), щоб заповнити таблицю порівняння.</p>
                <button className="btn btn-primary" onClick={() => setIsProductModalOpen(true)}>
                  Додати продукт
                </button>
              </div>
            ) : orderedCategoryFeatures.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🌳</div>
                <h3>Фічі ще не визначені</h3>
                <p>Ця категорія не містить жодної характеристики у ієрархії. Додайте їх для порівняння.</p>
                <button className="btn btn-primary" onClick={() => setIsFeatureModalOpen(true)}>
                  Налаштувати ієрархію
                </button>
              </div>
            ) : (
              <>
                <div className="highlight-controls">
                  <div className="highlight-legend">
                    <span className="legend-item"><span className="legend-color badge-4"></span> Відмінно</span>
                    <span className="legend-item"><span className="legend-color badge-3"></span> Добре</span>
                    <span className="legend-item"><span className="legend-color badge-2"></span> Частково</span>
                    <span className="legend-item"><span className="legend-color badge-1"></span> Слабо</span>
                    <span className="legend-item"><span className="legend-color badge-0"></span> Немає</span>
                  </div>
                  
                  <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.85rem' }}>Підсвічувати:</label>
                    <select 
                      className="form-control" 
                      style={{ padding: '0.3rem 0.6rem', fontSize: '0.85rem' }}
                      value={matrixHighlight}
                      onChange={(e) => setMatrixHighlight(e.target.value)}
                    >
                      <option value="all">Усі оцінки</option>
                      <option value="diffs">Тільки відмінності (де є розбіжності)</option>
                      <option value="excellent">Найкращі показники (відмінно)</option>
                    </select>
                  </div>
                </div>

                <div className="table-responsive-wrapper">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Характеристика</th>
                        {categoryProducts.map(p => (
                          <th key={p.id}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                              <span style={{ fontSize: '1rem', fontWeight: '700' }}>{p.name}</span>
                              <span style={{ fontSize: '0.75rem', fontWeight: 'normal', color: 'var(--text-muted)', textAlign: 'center', marginTop: '0.25rem' }}>
                                {p.description ? p.description.slice(0, 50) + (p.description.length > 50 ? '...' : '') : ''}
                              </span>
                              <button 
                                className="btn btn-danger btn-sm" 
                                style={{ marginTop: '0.5rem', padding: '0.15rem 0.4rem' }}
                                onClick={() => handleDeleteProduct(p.id)}
                              >
                                Видалити
                              </button>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {orderedCategoryFeatures.map(f => {
                        // Перевіряємо чи є у фічі діти
                        const isParent = features.some(child => child.parentId === f.id);

                        let hasDifferences = false;
                        if (categoryProducts.length > 1 && !isParent) {
                          const scores = categoryProducts.map(p => getRating(p.id, f.id).score);
                          hasDifferences = !scores.every(val => val === scores[0]);
                        }

                        return (
                          <tr key={f.id} className={isParent ? 'category-group-row' : ''}>
                            <td>
                              <div className="feature-cell-content">
                                {[...Array(f.depth)].map((_, i) => (
                                  <span key={i} className="feature-indent-space" />
                                ))}
                                {isParent ? '📁' : '🔹'}
                                <div style={{ display: 'inline-block' }}>
                                  <span style={{ display: 'block', fontWeight: isParent ? 'bold' : 'normal' }}>{f.name}</span>
                                  {!isParent && f.description && (
                                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>
                                      {f.description}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </td>

                            {categoryProducts.map(p => {
                              const rating = getRating(p.id, f.id);

                              if (isParent) {
                                // Порахуємо середній бал дочірніх фіч для даного продукту
                                const getLeafChildrenIds = (parentId) => {
                                  let leafIds = [];
                                  const children = features.filter(ch => ch.parentId === parentId && ch.categoryId === currentCategoryId);
                                  children.forEach(ch => {
                                    const subChildren = features.filter(c => c.parentId === ch.id);
                                    if (subChildren.length === 0) {
                                      leafIds.push(ch.id);
                                    } else {
                                      leafIds = [...leafIds, ...getLeafChildrenIds(ch.id)];
                                    }
                                  });
                                  return leafIds;
                                };
                                const leafIds = getLeafChildrenIds(f.id);
                                let averageDisplay = "-";
                                if (leafIds.length > 0) {
                                  const totalScore = leafIds.reduce((sum, fid) => sum + getRating(p.id, fid).score, 0);
                                  averageDisplay = (totalScore / leafIds.length).toFixed(1) + " / 4.0";
                                }

                                return (
                                  <td key={p.id} style={{ textAlign: 'center', color: 'var(--color-primary-light)', fontWeight: 'bold' }}>
                                    {averageDisplay}
                                  </td>
                                );
                              }

                              let cellClass = `rating-cell rating-${rating.score}`;
                              let showHighlight = true;

                              if (matrixHighlight === 'diffs' && !hasDifferences) {
                                showHighlight = false;
                              } else if (matrixHighlight === 'excellent' && rating.score !== 4) {
                                showHighlight = false;
                              }

                              if (!showHighlight) {
                                cellClass = 'rating-cell'; // звичайний клас без кольорового фону
                              }

                              return (
                                <td key={p.id} className={cellClass}>
                                  <div className="rating-cell-content">
                                    <span className={`rating-cell-badge ${ratingTexts[rating.score].class}`}>
                                      {ratingTexts[rating.score].label}
                                    </span>
                                    {rating.comment && (
                                      <span className="rating-cell-comment" title={rating.comment}>
                                        💬 {rating.comment}
                                      </span>
                                    )}
                                  </div>
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        )}

        {currentCategoryId && activeTab === 'gap' && (
          <div>
            {categoryProducts.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🔍</div>
                <h3>Неможливо провести аналіз</h3>
                <p>Будь ласка, додайте продукти у цю категорію для пошуку прогалин у підтримуваних можливостях.</p>
              </div>
            ) : (
              <div className="gap-grid">
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div className="glass-card primary-accent">
                    <div className="glass-card-title">Аналіз слабких сторін та прогалин</div>
                    <div className="analysis-summary-box">
                      <div>
                        <strong>Інструкція для аналітика:</strong> Прогалини вказують на відсутність (оцінка «Немає») або слабку реалізацію (оцінка «Слабка») важливих функцій.
                      </div>
                    </div>

                    <div className="gap-metric-row">
                      <span className="gap-metric-name">Характеристик у категорії:</span>
                      <span className="gap-metric-value">{orderedCategoryFeatures.length}</span>
                    </div>

                    <div className="gap-metric-row">
                      <span className="gap-metric-name">Фічі, яких не вистачає усім продуктам (100% прогалина):</span>
                      <span className="gap-metric-value" style={{ color: '#ef4444' }}>
                        {getMissingFeaturesInAll().length}
                      </span>
                    </div>

                    {getMissingFeaturesInAll().length > 0 && (
                      <div style={{ marginTop: '1rem' }}>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>
                          Ці фічі повністю ігноруються ринком:
                        </span>
                        <div className="gap-list">
                          {getMissingFeaturesInAll().map(f => (
                            <div key={f.id} className="gap-item">
                              <div className="gap-item-text">
                                <span className="gap-item-title">{f.name}</span>
                                <span className="gap-item-category">Категорія: {categories.find(c => c.id === currentCategoryId)?.name}</span>
                              </div>
                              <span className="gap-action-badge danger">Критична ринкова ніша</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="glass-card purple-accent">
                  <div className="glass-card-title">Порівняльний аналіз переваг</div>
                    
                    <div className="advantage-selector">
                      <div className="form-group" style={{ flex: 1 }}>
                        <label>Де шукаємо прогалини (А):</label>
                        <select 
                          className="form-control"
                          value={gapProductA}
                          onChange={(e) => setGapProductA(e.target.value)}
                        >
                          <option value="">Оберіть продукт...</option>
                          {categoryProducts.map(p => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                          ))}
                        </select>
                      </div>
                      
                      <div style={{ alignSelf: 'flex-end', paddingBottom: '0.5rem', fontWeight: 'bold' }}>VS</div>

                      <div className="form-group" style={{ flex: 1 }}>
                        <label>У порівнянні з лідером (Б):</label>
                        <select 
                          className="form-control"
                          value={gapProductB}
                          onChange={(e) => setGapProductB(e.target.value)}
                        >
                          <option value="">Оберіть продукт...</option>
                          {categoryProducts.map(p => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {gapProductA && gapProductB && gapProductA === gapProductB ? (
                      <div style={{ color: 'var(--color-warning)', fontSize: '0.9rem', textAlign: 'center' }}>
                        Оберіть два різних продукти для пошуку конкурентних переваг.
                      </div>
                    ) : gapProductA && gapProductB ? (
                      <div>
                        <h4 style={{ fontSize: '0.9rem', margin: '0 0 0.75rem 0' }}>
                          Фічі, які реалізовані у <strong>{categoryProducts.find(p => p.id === gapProductB)?.name}</strong> (Добре/Відмінно), але відсутні/слабкі у <strong>{categoryProducts.find(p => p.id === gapProductA)?.name}</strong>:
                        </h4>
                        
                        {getCompetitorAdvantages(gapProductA, gapProductB).length === 0 ? (
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                            Прогалин не виявлено. Продукт А не поступається продукту Б за основними параметрами.
                          </p>
                        ) : (
                          <div className="gap-list">
                            {getCompetitorAdvantages(gapProductA, gapProductB).map(f => (
                              <div key={f.id} className="gap-item">
                                <div className="gap-item-text">
                                  <span className="gap-item-title">{f.name}</span>
                                  <span className="gap-item-category">Бал у Б: {getRating(gapProductB, f.id).score} із 4</span>
                                </div>
                                <span className="gap-action-badge warning">Потрібно наздогнати</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center' }}>
                        Оберіть продукти у полях вище для аналізу розриву.
                      </p>
                    )}
                  </div>
                </div>

                <div className="glass-card" style={{ borderLeft: '4px solid var(--color-secondary)' }}>
                  <div className="glass-card-title">Автоматичний аналітичний звіт</div>
                  <div className="gap-report-container">
                    <div className="gap-report-heading">Результати порівняння</div>
                    <pre style={{ 
                      whiteSpace: 'pre-wrap', 
                      fontFamily: 'inherit', 
                      fontSize: '0.9rem',
                      color: 'var(--text-secondary)',
                      margin: 0
                    }}>
                      {generateAnalyticalReport()}
                    </pre>
                  </div>
                </div>

              </div>
            )}
          </div>
        )}

        {currentCategoryId && activeTab === 'schema' && (
          <div className="glass-card">
            <div className="glass-card-title">Конструктор дерева характеристик</div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
              Тут ви можете побудувати ієрархічну модель фіч. Фічі можна підпорядковувати іншим (наприклад, "Базовий IntelliSense" вкладено у "Автодоповнення").
            </p>

            {orderedCategoryFeatures.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🌳</div>
                <h3>Створіть першу характеристику</h3>
                <p>Додайте назву та короткий опис, щоб розпочати формування дерева вимог.</p>
                <button className="btn btn-primary" onClick={() => setIsFeatureModalOpen(true)}>
                  Створити характеристику
                </button>
              </div>
            ) : (
              <div className="tree-container">
                {orderedCategoryFeatures.map(f => {
                  return (
                    <div key={f.id} className="tree-node-wrapper">
                      <div className="tree-node">
                        {[...Array(f.depth)].map((_, i) => (
                          <div key={i} className="tree-node-indent" />
                        ))}
                        
                        <div className="tree-node-info">
                          <span className="tree-node-name">
                            {features.some(child => child.parentId === f.id) ? '📁' : '🔹'} {f.name}
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>
                              (ID: {f.id})
                            </span>
                          </span>
                          {f.description && <span className="tree-node-desc">{f.description}</span>}
                        </div>

                        <div className="tree-node-actions">
                          <button 
                            className="btn btn-secondary btn-sm"
                            onClick={() => {
                              setNewFeatureParentId(f.id);
                              setIsFeatureModalOpen(true);
                            }}
                            title="Додати дочірню фічу"
                          >
                            ➕
                          </button>
                          <button 
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDeleteFeature(f.id)}
                            title="Видалити фічу"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {currentCategoryId && activeTab === 'products' && (
          <div>
            {categoryProducts.length === 0 ? (
              <div className="glass-card">
                <div className="empty-state">
                  <div className="empty-state-icon">⚙️</div>
                  <h3>Спочатку додайте хоча б один продукт</h3>
                  <p>Для виставлення оцінок потрібні продукти у цій категорії.</p>
                  <button className="btn btn-primary" onClick={() => setIsProductModalOpen(true)}>
                    Додати новий продукт
                  </button>
                </div>
              </div>
            ) : (
              <div className="product-editor-grid">
                
                <div className="product-list">
                  <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Продукти ({categoryProducts.length})
                  </h3>
                  {categoryProducts.map(p => (
                    <div 
                      key={p.id} 
                      className={`product-list-item ${selectedProductId === p.id ? 'active' : ''}`}
                      onClick={() => setSelectedProductId(p.id)}
                    >
                      <div className="product-avatar">
                        {p.name.charAt(0)}
                      </div>
                      <div className="product-item-details">
                        <span className="product-item-name">{p.name}</span>
                        <span className="product-item-features-count">
                          Оцінено фіч: {orderedCategoryFeatures.filter(f => !features.some(ch => ch.parentId === f.id) && getRating(p.id, f.id).score > 0).length} / {orderedCategoryFeatures.filter(f => !features.some(ch => ch.parentId === f.id)).length}
                        </span>
                      </div>
                    </div>
                  ))}
                  
                  <button 
                    className="btn btn-secondary" 
                    style={{ marginTop: '1rem' }}
                    onClick={() => setIsProductModalOpen(true)}
                  >
                    🚀 Додати новий продукт
                  </button>
                </div>

                {selectedProductId && (
                  <div className="glass-card">
                    <div className="ratings-panel-header">
                      <div>
                        <h2 style={{ fontSize: '1.3rem', margin: 0 }}>
                          Оцінювання: {products.find(p => p.id === selectedProductId)?.name}
                        </h2>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0.25rem 0 0 0' }}>
                          {products.find(p => p.id === selectedProductId)?.description}
                        </p>
                      </div>
                      <button 
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteProduct(selectedProductId)}
                      >
                        🗑️ Видалити продукт
                      </button>
                    </div>

                    {orderedCategoryFeatures.filter(f => !features.some(child => child.parentId === f.id)).length === 0 ? (
                      <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
                        Категорія не має фіч для оцінювання. Спочатку створіть фічі у конструкторі дерева.
                      </p>
                    ) : (
                      <div>
                        {orderedCategoryFeatures.map(f => {
                          const isParent = features.some(child => child.parentId === f.id);
                          if (isParent) return null; // Оцінюються тільки кінцеві фічі (листові)

                          const getBreadcrumbs = (feat) => {
                            let path = [];
                            let current = feat;
                            while (current.parentId) {
                              const parent = features.find(p => p.id === current.parentId);
                              if (parent) {
                                path.unshift(parent.name);
                                current = parent;
                              } else {
                                break;
                              }
                            }
                            return path.join(' ➔ ');
                          };

                          const path = getBreadcrumbs(f);
                          const rating = getRating(selectedProductId, f.id);

                          return (
                            <div key={f.id} className="rating-editor-item">
                              <div className="rating-editor-item-title">
                                <div>
                                  {path && <span className="rating-feature-path">{path}</span>}
                                  <span className="rating-feature-name" style={{ display: 'block', marginTop: '0.15rem' }}>
                                    {f.name}
                                  </span>
                                  {f.description && (
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.2rem' }}>
                                      {f.description}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <div className="rating-control-section">
                                <div className="rating-selector-buttons">
                                  {[0, 1, 2, 3, 4].map(scoreValue => (
                                    <button
                                      key={scoreValue}
                                      className={`rating-btn ${rating.score === scoreValue ? `active-${scoreValue}` : ''}`}
                                      onClick={() => handleRatingChange(selectedProductId, f.id, scoreValue)}
                                    >
                                      {ratingTexts[scoreValue].label}
                                    </button>
                                  ))}
                                </div>

                                <div className="form-group rating-comment-input">
                                  <input 
                                    type="text" 
                                    className="form-control"
                                    placeholder="Коментар розробника (наприклад: 'підтримка через плагін')"
                                    value={rating.comment}
                                    onChange={(e) => handleRatingChange(selectedProductId, f.id, rating.score, e.target.value)}
                                  />
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

              </div>
            )}
          </div>
        )}

      </main>

      {isCategoryModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">Створення категорії порівняння</h3>
              <button className="modal-close-btn" onClick={() => setIsCategoryModalOpen(false)}>×</button>
            </div>
            <form onSubmit={handleAddCategory}>
              <div className="modal-body">
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label>Назва категорії:</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Наприклад: Редактори коду, Сервіси доставки..." 
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    required
                    autoFocus
                  />
                </div>
                <div className="form-group">
                  <label>Короткий опис або критерій порівняння:</label>
                  <textarea 
                    className="form-control" 
                    rows="3"
                    placeholder="Для чого створена категорія..." 
                    value={newCategoryDesc}
                    onChange={(e) => setNewCategoryDesc(e.target.value)}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setIsCategoryModalOpen(false)}>Скасувати</button>
                <button type="submit" className="btn btn-primary">Створити</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isFeatureModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">Нова характеристика</h3>
              <button className="modal-close-btn" onClick={() => setIsFeatureModalOpen(false)}>×</button>
            </div>
            <form onSubmit={handleAddFeature}>
              <div className="modal-body">
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label>Назва характеристики:</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Наприклад: Імпорт тегів з мережі" 
                    value={newFeatureName}
                    onChange={(e) => setNewFeatureName(e.target.value)}
                    required
                    autoFocus
                  />
                </div>
                
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label>Батьківська характеристика (для ієрархії):</label>
                  <select 
                    className="form-control"
                    value={newFeatureParentId}
                    onChange={(e) => setNewFeatureParentId(e.target.value)}
                  >
                    <option value="">Немає (Це коренева фіча першого рівня)</option>
                    {orderedCategoryFeatures.map(f => (
                      <option key={f.id} value={f.id}>
                        {'— '.repeat(f.depth) + f.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Детальний опис:</label>
                  <textarea 
                    className="form-control" 
                    rows="3"
                    placeholder="Поясніть, що оцінює ця характеристика..." 
                    value={newFeatureDesc}
                    onChange={(e) => setNewFeatureDesc(e.target.value)}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setIsFeatureModalOpen(false)}>Скасувати</button>
                <button type="submit" className="btn btn-primary">Створити</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isProductModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">Додавання продукту</h3>
              <button className="modal-close-btn" onClick={() => setIsProductModalOpen(false)}>×</button>
            </div>
            <form onSubmit={handleAddProduct}>
              <div className="modal-body">
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label>Назва продукту / сервісу:</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Наприклад: FBReader, VS Code..." 
                    value={newProductName}
                    onChange={(e) => setNewProductName(e.target.value)}
                    required
                    autoFocus
                  />
                </div>
                <div className="form-group">
                  <label>Короткий опис продукту:</label>
                  <textarea 
                    className="form-control" 
                    rows="3"
                    placeholder="Версія, посилання на сайт, розробник..." 
                    value={newProductDesc}
                    onChange={(e) => setNewProductDesc(e.target.value)}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setIsProductModalOpen(false)}>Скасувати</button>
                <button type="submit" className="btn btn-primary">Додати</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
