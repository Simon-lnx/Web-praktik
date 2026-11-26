
(() => {
  'use strict';

  const STORAGE_KEY = 'teamflow-workspace-v1';

  const statuses = [
    { id: 'todo', title: 'К выполнению', color: '#a6abb7', className: 'status-todo' },
    { id: 'doing', title: 'В работе', color: '#6e87ee', className: 'status-doing' },
    { id: 'review', title: 'На проверке', color: '#e3ad4d', className: 'status-review' },
    { id: 'done', title: 'Готово', color: '#4db592', className: 'status-done' }
  ];

  const memberColors = [
    '#e9edff|#5872df',
    '#e8f7f1|#3fa888',
    '#fff1e5|#c88c48',
    '#f1ebff|#8a70cb',
    '#ffecec|#ca7777',
    '#e9f4fb|#5591b2'
  ];

  const projectColors = [
    '#6f87ed',
    '#e6a84a',
    '#51b695',
    '#a183dc',
    '#e17c8a'
  ];

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  function dateOffset(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);

    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  // Начальные демонстрационные данные

  function makeInitialState() {
    const members = [
      {
        id: 'm1',
        name: 'Абай Алтымышов',
        role: 'Руководитель проекта',
        color: memberColors[0]
      },
      {
        id: 'm2',
        name: 'Айдана Токтосунова',
        role: '2D-аниматор',
        color: memberColors[1]
      },
      {
        id: 'm3',
        name: 'Эрмек Садыков',
        role: 'Разработчик',
        color: memberColors[2]
      },
      {
        id: 'm4',
        name: 'Мээрим Осмонова',
        role: 'Дизайнер',
        color: memberColors[3]
      },
      {
        id: 'm5',
        name: 'Данияр Беков',
        role: 'Монтаж и звук',
        color: memberColors[4]
      }
    ];

    const projects = [
      {
        id: 'p1',
        name: 'Beacon',
        description: 'Образовательная платформа',
        color: projectColors[0]
      },
      {
        id: 'p2',
        name: 'Анимационный проект',
        description: 'Короткометражная история',
        color: projectColors[1]
      },
      {
        id: 'p3',
        name: 'Командная база',
        description: 'Внутренние процессы',
        color: projectColors[2]
      }
    ];

    const tasks = [
      {
        id: 't1',
        title: 'Подготовить структуру главной страницы',
        description: 'Проверить блоки главной страницы и порядок разделов.',
        status: 'todo',
        projectId: 'p1',
        assigneeId: 'm3',
        priority: 'high',
        due: dateOffset(1),
        label: 'Разработка'
      },
      {
        id: 't2',
        title: 'Собрать референсы для карты',
        description: 'Подобрать аккуратные обозначения и цветовые решения для слоёв.',
        status: 'todo',
        projectId: 'p1',
        assigneeId: 'm4',
        priority: 'medium',
        due: dateOffset(3),
        label: 'Исследование'
      },
      {
        id: 't3',
        title: 'Проверить координаты месторождений',
        description: 'Сверить данные и названия объектов перед публикацией.',
        status: 'todo',
        projectId: 'p1',
        assigneeId: 'm1',
        priority: 'high',
        due: dateOffset(2),
        label: 'Исследование'
      },
      {
        id: 't4',
        title: 'Нарисовать экран загрузки',
        description: 'Создать простую иллюстрацию в стиле остальных элементов сайта.',
        status: 'doing',
        projectId: 'p1',
        assigneeId: 'm4',
        priority: 'low',
        due: dateOffset(5),
        label: 'Дизайн'
      },
      {
        id: 't5',
        title: 'Подключить слои карты',
        description: 'Проверить переключение рек, озёр и полезных ископаемых.',
        status: 'doing',
        projectId: 'p1',
        assigneeId: 'm3',
        priority: 'high',
        due: dateOffset(0),
        label: 'Разработка'
      },
      {
        id: 't6',
        title: 'Подготовить цветовую палитру',
        description: 'Согласовать основные цвета интерфейса и подписи.',
        status: 'doing',
        projectId: 'p1',
        assigneeId: 'm1',
        priority: 'medium',
        due: dateOffset(4),
        label: 'Дизайн'
      },
      {
        id: 't7',
        title: 'Проверить сценарий первой сцены',
        description: 'Оценить темп, последовательность действий и понятность сцены.',
        status: 'review',
        projectId: 'p2',
        assigneeId: 'm2',
        priority: 'medium',
        due: dateOffset(0),
        label: 'Контент'
      },
      {
        id: 't8',
        title: 'Свести тестовую звуковую дорожку',
        description: 'Подобрать уровни громкости и убрать резкие переходы.',
        status: 'review',
        projectId: 'p2',
        assigneeId: 'm5',
        priority: 'low',
        due: dateOffset(2),
        label: 'Организация'
      },
      {
        id: 't9',
        title: 'Создать эскизы персонажей',
        description: 'Подготовить несколько силуэтов и выбрать направление.',
        status: 'done',
        projectId: 'p2',
        assigneeId: 'm2',
        priority: 'medium',
        due: dateOffset(-2),
        label: 'Дизайн'
      },
      {
        id: 't10',
        title: 'Составить план на неделю',
        description: 'Разбить работу на небольшие понятные задачи.',
        status: 'done',
        projectId: 'p3',
        assigneeId: 'm1',
        priority: 'high',
        due: dateOffset(-1),
        label: 'Организация'
      },
      {
        id: 't11',
        title: 'Подготовить шаблон карточки',
        description: 'Определить поля, которые должны быть у каждой задачи.',
        status: 'done',
        projectId: 'p3',
        assigneeId: 'm3',
        priority: 'low',
        due: dateOffset(-3),
        label: 'Разработка'
      },
      {
        id: 't12',
        title: 'Собрать список участников',
        description: 'Уточнить роли и зоны ответственности команды.',
        status: 'done',
        projectId: 'p3',
        assigneeId: 'm1',
        priority: 'medium',
        due: dateOffset(-4),
        label: 'Организация'
      }
    ];

    return { members, projects, tasks };
  }

  // Загрузка данных из LocalStorage

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) return makeInitialState();

      const parsed = JSON.parse(saved);

      if (
        !parsed ||
        !Array.isArray(parsed.members) ||
        !Array.isArray(parsed.projects) ||
        !Array.isArray(parsed.tasks)
      ) {
        return makeInitialState();
      }

      return parsed;

    } catch (error) {
      console.warn('Не удалось прочитать локальные данные:', error);
      return makeInitialState();
    }
  }

  let state = loadState();

  let currentView = 'board';
  let displayMode = 'board';
  let selectedProject = 'all';
  let dragTaskId = null;
  let toastTimer = null;

  // Сохранение данных

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;

    } catch (error) {
      console.error('Не удалось сохранить данные:', error);

      showToast(
        'Не удалось сохранить данные. Возможно, хранилище браузера заполнено.'
      );

      return false;
    }
  }

  // Вспомогательные функции

  function escapeHtml(value) {
    return String(value ?? '').replace(
      /[&<>"']/g,
      char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      })[char]
    );
  }

  function initials(name) {
    return String(name || '?')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(part => part[0] || '')
      .join('')
      .toUpperCase();
  }

  function getMember(id) {
    return state.members.find(member => member.id === id);
  }

  function getProject(id) {
    return state.projects.find(project => project.id === id);
  }

  function getStatus(id) {
    return statuses.find(status => status.id === id) || statuses[0];
  }

  function todayString() {
    return dateOffset(0);
  }

  function formatDue(dateString) {
    if (!dateString) return 'Без срока';

    const target = new Date(`${dateString}T00:00:00`);
    const now = new Date(`${todayString()}T00:00:00`);

    const diff = Math.round((target - now) / 86400000);

    if (diff === 0) return 'Сегодня';
    if (diff === 1) return 'Завтра';
    if (diff === -1) return 'Вчера';

    return target
      .toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'short'
      })
      .replace('.', '');
  }

  function isOverdue(task) {
    return Boolean(
      task.due &&
      task.due < todayString() &&
      task.status !== 'done'
    );
  }

  function labelClass(label) {
    return ({
      'Разработка': 'label-development',
      'Контент': 'label-content',
      'Исследование': 'label-research',
      'Организация': 'label-organization'
    })[label] || '';
  }

  function priorityText(priority) {
    return ({
      high: 'Высокий',
      medium: 'Средний',
      low: 'Низкий'
    })[priority] || 'Средний';
  }

  function avatarHtml(member, extraClass = '') {
    if (!member) {
      return `<span class="avatar ${extraClass}" style="background:#f0f1f5;color:#a1a6b2">?</span>`;
    }

    const colors = String(member.color || memberColors[0]).split('|');

    return `
      <span
        class="avatar ${extraClass}"
        title="${escapeHtml(member.name)}"
        style="background:${escapeHtml(colors[0])};color:${escapeHtml(colors[1])}"
      >
        ${escapeHtml(initials(member.name))}
      </span>
    `;
  }

  function showToast(message) {
    const toast = $('#toast');

    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2600);
  }

  // Главная отрисовка интерфейса

  function render() {
    renderHeaderPeople();
    renderNavigation();
    renderFilters();
    renderMetrics();
    renderView();
    renderTeam();
    renderStats();
  }

  function renderHeaderPeople() {
    $('#activePeople').innerHTML = state.members
      .slice(0, 4)
      .map(member => avatarHtml(member))
      .join('');
  }

  // Навигация проектов

  function renderNavigation() {
    $('#projectNav').innerHTML = state.projects.map(project => {
      const count = state.tasks.filter(
        task => task.projectId === project.id
      ).length;

      return `
        <button
          class="project-link ${selectedProject === project.id ? 'active' : ''}"
          data-project="${escapeHtml(project.id)}"
        >
          <i class="project-dot" style="background:${escapeHtml(project.color)}"></i>
          <span>${escapeHtml(project.name)}</span>
          <span class="project-num">${count}</span>
        </button>
      `;
    }).join('');

    $('#navTaskCount').textContent = state.tasks.length;

    $$('.project-link').forEach(button => {
      button.addEventListener('click', () => {
        selectedProject = button.dataset.project;
        $('#projectFilter').value = selectedProject;

        setView('board');
        render();
      });
    });
  }

  // Фильтры

  function renderFilters() {
    const assignee = $('#assigneeFilter');
    const oldAssignee = assignee.value || 'all';

    assignee.innerHTML =
      `<option value="all">Все участники</option>` +
      state.members.map(member => `
        <option value="${escapeHtml(member.id)}">
          ${escapeHtml(member.name)}
        </option>
      `).join('');

    assignee.value = state.members.some(
      member => member.id === oldAssignee
    ) ? oldAssignee : 'all';

    const project = $('#projectFilter');

    project.innerHTML =
      `<option value="all">Все проекты</option>` +
      state.projects.map(item => `
        <option value="${escapeHtml(item.id)}">
          ${escapeHtml(item.name)}
        </option>
      `).join('');

    project.value = state.projects.some(
      item => item.id === selectedProject
    ) ? selectedProject : 'all';
  }

  function filteredTasks() {
    const query = $('#globalSearch')
      .value
      .trim()
      .toLocaleLowerCase('ru');

    const assigneeId = $('#assigneeFilter').value;
    const projectId = $('#projectFilter').value;

    return state.tasks.filter(task => {
      const member = getMember(task.assigneeId);
      const project = getProject(task.projectId);

      const matchesSearch =
        !query ||
        [
          task.title,
          task.description,
          task.label,
          member?.name,
          project?.name
        ].some(value =>
          String(value || '')
            .toLocaleLowerCase('ru')
            .includes(query)
        );

      const matchesAssignee =
        assigneeId === 'all' ||
        task.assigneeId === assigneeId;

      const matchesProject =
        projectId === 'all' ||
        task.projectId === projectId;

      const matchesMine =
        currentView !== 'my' ||
        task.assigneeId === 'm1';

      return (
        matchesSearch &&
        matchesAssignee &&
        matchesProject &&
        matchesMine
      );
    });
  }

  // Статистика

  function renderMetrics() {
    const tasks = state.tasks;

    const doing = tasks.filter(
      task => task.status === 'doing'
    ).length;

    const review = tasks.filter(
      task => task.status === 'review'
    ).length;

    const done = tasks.filter(
      task => task.status === 'done'
    ).length;

    $('#metricTotal').textContent = tasks.length;
    $('#metricDoing').textContent = doing;
    $('#metricReview').textContent = review;
    $('#metricDone').textContent = done;

    $('#completionRate').textContent =
      `${tasks.length ? Math.round(done / tasks.length * 100) : 0}%`;
  }

  // Переключение страниц

  function renderView() {
    const titles = {
      board: [
        'Доска задач',
        'Всё важное по проектам вашей команды — в одном месте.'
      ],
      my: [
        'Мои задачи',
        'Задачи, за которые вы отвечаете.'
      ],
      team: [
        'Команда',
        'Участники и их текущая нагрузка.'
      ],
      stats: [
        'Обзор прогресса',
        'Краткая картина того, как движется работа.'
      ]
    };

    $('#pageTitle').textContent = titles[currentView][0];
    $('#pageSubtitle').textContent = titles[currentView][1];
    $('#breadcrumbCurrent').textContent = titles[currentView][0];

    $('#overviewGrid').classList.toggle(
      'hidden',
      currentView === 'team'
    );

    $('#boardSection').classList.toggle(
      'hidden',
      currentView === 'team' || currentView === 'stats'
    );

    $('#teamSection').classList.toggle(
      'hidden',
      currentView !== 'team'
    );

    $('#statsSection').classList.toggle(
      'hidden',
      currentView !== 'stats'
    );

    if (currentView === 'team' || currentView === 'stats') {
      return;
    }

    $('#boardArea').classList.toggle(
      'hidden',
      displayMode !== 'board'
    );

    $('#listArea').classList.toggle(
      'hidden',
      displayMode !== 'list'
    );

    $$('.view-tab').forEach(tab => {
      tab.classList.toggle(
        'active',
        tab.dataset.mode === displayMode
      );
    });

    renderBoard();
    renderList();
  }

  // HTML карточки задачи

  function cardHtml(task) {
    const member = getMember(task.assigneeId);
    const project = getProject(task.projectId);

    const dueClass = isOverdue(task) ? ' due-overdue' : '';

    const projectColor = project?.color || '#aab0bf';

    return `
      <article
        class="task-card"
        draggable="true"
        data-task="${escapeHtml(task.id)}"
        tabindex="0"
        role="button"
        aria-label="Открыть задачу: ${escapeHtml(task.title)}"
      >
        <div class="card-topline">
          <span class="task-label ${labelClass(task.label)}">
            ${escapeHtml(task.label || 'Задача')}
          </span>

          <span class="priority priority-${escapeHtml(task.priority || 'medium')}">
            <i></i>
            ${priorityText(task.priority)}
          </span>
        </div>

        <h3>${escapeHtml(task.title)}</h3>

        ${
          task.description
            ? `<p class="task-description">${escapeHtml(task.description)}</p>`
            : ''
        }

        ${
          project
            ? `
              <div class="card-project">
                <i style="background:${escapeHtml(projectColor)}"></i>
                ${escapeHtml(project.name)}
              </div>
            `
            : ''
        }

        <div class="card-divider"></div>

        <div class="card-bottom">
          <div class="card-meta">
            <span class="${dueClass}">
              <svg viewBox="0 0 16 16">
                <rect x="2.5" y="3.5" width="11" height="10" rx="2"/>
                <path d="M5 2v3M11 2v3M3 6.5h10"/>
              </svg>
              ${escapeHtml(formatDue(task.due))}
            </span>
          </div>

          <div class="avatar-stack">
            ${avatarHtml(member)}
          </div>
        </div>
      </article>
    `;
  }

  // Канбан-доска и Drag & Drop

  function renderBoard() {
    const tasks = filteredTasks();

    $('#boardColumns').innerHTML = statuses.map(status => {
      const items = tasks.filter(
        task => task.status === status.id
      );

      return `
        <section
          class="board-column"
          data-status="${status.id}"
        >
          <div class="column-header">
            <div class="column-title-wrap">
              <i
                class="column-dot"
                style="background:${status.color}"
              ></i>

              <span class="column-title">
                ${status.title}
              </span>

              <span class="column-count">
                ${items.length}
              </span>
            </div>

            <button
              class="icon-button column-menu"
              data-column-menu="${status.id}"
              title="Добавить задачу"
            >
              ···
            </button>
          </div>

          <div class="task-stack">
            ${
              items.length
                ? items.map(cardHtml).join('')
                : '<div class="empty-column">Пока здесь пусто</div>'
            }
          </div>

          <button
            class="add-card-button"
            data-add-status="${status.id}"
          >
            <span>+</span>
            Добавить задачу
          </button>
        </section>
      `;
    }).join('');

    // Обработчики карточек

    $$('.task-card').forEach(card => {
      card.addEventListener('click', () => {
        openTaskModal(card.dataset.task);
      });

      card.addEventListener('keydown', event => {
        if (
          event.key === 'Enter' ||
          event.key === ' '
        ) {
          event.preventDefault();
          openTaskModal(card.dataset.task);
        }
      });

      // Начало перетаскивания

      card.addEventListener('dragstart', event => {
        dragTaskId = card.dataset.task;

        card.classList.add('dragging');

        event.dataTransfer.effectAllowed = 'move';

        event.dataTransfer.setData(
          'text/plain',
          dragTaskId
        );
      });

      // Завершение перетаскивания

      card.addEventListener('dragend', () => {
        card.classList.remove('dragging');

        $$('.board-column').forEach(column => {
          column.classList.remove('drag-over');
        });

        dragTaskId = null;
      });
    });

    // Обработчики колонок

    $$('.board-column').forEach(column => {

      column.addEventListener('dragover', event => {
        event.preventDefault();

        column.classList.add('drag-over');

        event.dataTransfer.dropEffect = 'move';
      });

      column.addEventListener('dragleave', event => {
        if (!column.contains(event.relatedTarget)) {
          column.classList.remove('drag-over');
        }
      });

      // Перемещение карточки в новую колонку

      column.addEventListener('drop', event => {
        event.preventDefault();

        column.classList.remove('drag-over');

        const id =
          event.dataTransfer.getData('text/plain') ||
          dragTaskId;

        const task = state.tasks.find(
          item => item.id === id
        );

        if (
          task &&
          task.status !== column.dataset.status
        ) {
          task.status = column.dataset.status;

          saveState();
          render();

          showToast(
            `Задача перемещена: ${getStatus(task.status).title}`
          );
        }
      });
    });

    // Добавление карточек

    $$('[data-add-status]').forEach(button => {
      button.addEventListener('click', () => {
        openTaskModal(null, button.dataset.addStatus);
      });
    });

    $$('[data-column-menu]').forEach(button => {
      button.addEventListener('click', () => {
        openTaskModal(null, button.dataset.columnMenu);
      });
    });
  }

  // Табличное представление задач

  function renderList() {
    const tasks = filteredTasks();

    if (!tasks.length) {
      $('#listArea').innerHTML = `
        <div class="empty-state">
          <strong>Ничего не найдено</strong>
          Попробуйте изменить фильтры или поисковый запрос.
        </div>
      `;

      return;
    }

    $('#listArea').innerHTML = `
      <table class="list-table">
        <thead>
          <tr>
            <th>ЗАДАЧА</th>
            <th>ПРОЕКТ</th>
            <th>СТАТУС</th>
            <th>ИСПОЛНИТЕЛЬ</th>
            <th>СРОК</th>
            <th>ПРИОРИТЕТ</th>
          </tr>
        </thead>

        <tbody>
          ${
            tasks.map(task => {
              const member = getMember(task.assigneeId);
              const project = getProject(task.projectId);
              const status = getStatus(task.status);

              return `
                <tr data-list-task="${escapeHtml(task.id)}">
                  <td class="list-task-title">
                    ${escapeHtml(task.title)}
                  </td>

                  <td>
                    ${escapeHtml(project?.name || '—')}
                  </td>

                  <td>
                    <span class="status-pill ${status.className}">
                      <i></i>
                      ${status.title}
                    </span>
                  </td>

                  <td>
                    ${member ? escapeHtml(member.name) : 'Не назначен'}
                  </td>

                  <td class="${isOverdue(task) ? 'due-overdue' : ''}">
                    ${escapeHtml(formatDue(task.due))}
                  </td>

                  <td>
                    ${priorityText(task.priority)}
                  </td>
                </tr>
              `;
            }).join('')
          }
        </tbody>
      </table>
    `;

    $$('[data-list-task]').forEach(row => {
      row.addEventListener('click', () => {
        openTaskModal(row.dataset.listTask);
      });
    });
  }

  // Страница команды

  function renderTeam() {
    $('#teamGrid').innerHTML = state.members.map(member => {
      const assigned = state.tasks.filter(
        task => task.assigneeId === member.id
      );

      const complete = assigned.filter(
        task => task.status === 'done'
      ).length;

      const percent = assigned.length
        ? Math.round(complete / assigned.length * 100)
        : 0;

      return `
        <article class="member-card">
          <div class="member-top">
            ${avatarHtml(member)}

            <div class="member-info">
              <strong>${escapeHtml(member.name)}</strong>
              <small>${escapeHtml(member.role || 'Участник команды')}</small>
            </div>

            <span class="member-task-count">
              ${assigned.length} задач
            </span>
          </div>

          <div class="member-progress">
            <span style="width:${percent}%"></span>
          </div>

          <div class="member-footer">
            <span>Выполнено</span>
            <strong>${percent}%</strong>
          </div>
        </article>
      `;
    }).join('') || `
      <div class="empty-state">
        <strong>Команда пока пуста</strong>
        Добавьте первого участника.
      </div>
    `;
  }

  // Страница статистики

  function renderStats() {
    const total = state.tasks.length || 1;

    $('#statusBreakdown').innerHTML = statuses.map(status => {
      const count = state.tasks.filter(
        task => task.status === status.id
      ).length;

      const width = count / total * 100;

      return `
        <div class="bar-row">
          <span class="bar-label">${status.title}</span>

          <div class="bar-track">
            <div
              class="bar-fill"
              style="width:${width}%;background:${status.color}"
            ></div>
          </div>

          <span class="bar-value">${count}</span>
        </div>
      `;
    }).join('');

    const priorities = [
      { id: 'high', title: 'Высокий', color: '#e47d7d' },
      { id: 'medium', title: 'Средний', color: '#e4b154' },
      { id: 'low', title: 'Низкий', color: '#60b99a' }
    ];

    $('#priorityBreakdown').innerHTML = priorities.map(priority => {
      const count = state.tasks.filter(
        task => task.priority === priority.id
      ).length;

      return `
        <div class="bar-row">
          <span class="bar-label">${priority.title}</span>

          <div class="bar-track">
            <div
              class="bar-fill"
              style="width:${count / total * 100}%;background:${priority.color}"
            ></div>
          </div>

          <span class="bar-value">${count}</span>
        </div>
      `;
    }).join('');
  }

  // Переключение разделов

  function setView(view) {
    currentView = view;

    $$('.nav-item[data-view]').forEach(button => {
      button.classList.toggle(
        'active',
        button.dataset.view === view
      );
    });

    if (view === 'board' || view === 'my') {
      displayMode = displayMode || 'board';
    }

    renderView();
  }

  // Модальные окна

  function openModal(id) {
    const modal = document.getElementById(id);

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const modal = document.getElementById(id);

    modal.classList.add('hidden');

    if ($$('.modal-backdrop:not(.hidden)').length === 0) {
      document.body.style.overflow = '';
    }
  }

  // Заполнение списков в форме задачи

  function populateTaskOptions() {
    $('#taskProject').innerHTML = state.projects.map(project => `
      <option value="${escapeHtml(project.id)}">
        ${escapeHtml(project.name)}
      </option>
    `).join('');

    $('#taskAssignee').innerHTML = `
      <option value="">Не назначен</option>
    ` +
    state.members.map(member => `
      <option value="${escapeHtml(member.id)}">
        ${escapeHtml(member.name)}
      </option>
    `).join('');
  }

  // Создание и редактирование карточек

  function openTaskModal(taskId = null, defaultStatus = 'todo') {
    populateTaskOptions();

    const task = taskId
      ? state.tasks.find(item => item.id === taskId)
      : null;

    $('#taskForm').reset();

    $('#taskId').value = task?.id || '';
    $('#taskTitle').value = task?.title || '';
    $('#taskDescription').value = task?.description || '';

    $('#taskProject').value =
      task?.projectId ||
      (selectedProject !== 'all'
        ? selectedProject
        : state.projects[0]?.id || '');

    $('#taskStatus').value = task?.status || defaultStatus;
    $('#taskAssignee').value = task?.assigneeId || '';
    $('#taskPriority').value = task?.priority || 'medium';
    $('#taskDue').value = task?.due || '';
    $('#taskLabel').value = task?.label || 'Разработка';

    $('#modalTitle').textContent = task
      ? 'Редактировать задачу'
      : 'Новая задача';

    $('#deleteTaskBtn').classList.toggle('hidden', !task);

    openModal('taskModalBackdrop');

    setTimeout(() => $('#taskTitle').focus(), 50);
  }

  // Генерация уникального ID

  function createId(prefix) {
    return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  }

  // Сохранение формы задачи

  $('#taskForm').addEventListener('submit', event => {
    event.preventDefault();

    const title = $('#taskTitle').value.trim();

    if (!title) {
      $('#taskTitle').focus();
      return;
    }

    const id = $('#taskId').value;

    const data = {
      title,
      description: $('#taskDescription').value.trim(),
      projectId: $('#taskProject').value,
      status: $('#taskStatus').value,
      assigneeId: $('#taskAssignee').value,
      priority: $('#taskPriority').value,
      due: $('#taskDue').value,
      label: $('#taskLabel').value
    };

    if (id) {
      const existing = state.tasks.find(
        task => task.id === id
      );

      if (existing) {
        Object.assign(existing, data);
      }

      showToast('Задача обновлена');

    } else {
      state.tasks.unshift({
        id: createId('t'),
        ...data
      });

      showToast('Новая задача добавлена');
    }

    saveState();
    closeModal('taskModalBackdrop');
    render();
  });

  // Удаление задачи

  $('#deleteTaskBtn').addEventListener('click', () => {
    const id = $('#taskId').value;

    const task = state.tasks.find(
      item => item.id === id
    );

    if (
      !task ||
      !confirm(`Удалить задачу «${task.title}»?`)
    ) {
      return;
    }

    state.tasks = state.tasks.filter(
      item => item.id !== id
    );

    saveState();
    closeModal('taskModalBackdrop');
    render();

    showToast('Задача удалена');
  });

  // Добавление участника

  $('#memberForm').addEventListener('submit', event => {
    event.preventDefault();

    const name = $('#memberName').value.trim();

    if (!name) return;

    const role =
      $('#memberRole').value.trim() ||
      'Участник команды';

    state.members.push({
      id: createId('m'),
      name,
      role,
      color: memberColors[
        state.members.length % memberColors.length
      ]
    });

    saveState();
    closeModal('memberModalBackdrop');
    render();

    $('#memberForm').reset();

    showToast('Участник добавлен в команду');
  });

  // Создание проекта

  $('#projectForm').addEventListener('submit', event => {
    event.preventDefault();

    const name = $('#projectName').value.trim();

    if (!name) return;

    const project = {
      id: createId('p'),
      name,
      description: $('#projectDescription').value.trim(),
      color: projectColors[
        state.projects.length % projectColors.length
      ]
    };

    state.projects.push(project);
    selectedProject = project.id;

    saveState();
    closeModal('projectModalBackdrop');

    $('#projectForm').reset();

    render();

    showToast('Проект создан');
  });

  // Обработчики кнопок навигации

  $$('.nav-item[data-view]').forEach(button => {
    button.addEventListener('click', () => {
      setView(button.dataset.view);

      if (window.innerWidth <= 820) {
        $('#sidebar').classList.remove('open');
      }
    });
  });

  // Переключение доски и списка

  $$('.view-tab').forEach(button => {
    button.addEventListener('click', () => {
      displayMode = button.dataset.mode;
      renderView();
    });
  });

  // Основные кнопки

  $('#newTaskBtn').addEventListener('click', () => {
    openTaskModal();
  });

  $('#addMemberBtn').addEventListener('click', () => {
    openModal('memberModalBackdrop');
  });

  $('#inviteBtn').addEventListener('click', () => {
    openModal('memberModalBackdrop');
  });

  $('#addProjectBtn').addEventListener('click', () => {
    openModal('projectModalBackdrop');
  });

  // Обработчики фильтров

  $('#assigneeFilter').addEventListener('change', renderView);

  $('#projectFilter').addEventListener('change', event => {
    selectedProject = event.target.value;

    renderNavigation();
    renderView();
  });

  $('#globalSearch').addEventListener('input', renderView);

  $('#clearFiltersBtn').addEventListener('click', () => {
    $('#assigneeFilter').value = 'all';
    $('#projectFilter').value = 'all';
    $('#globalSearch').value = '';

    selectedProject = 'all';

    render();

    showToast('Фильтры сброшены');
  });

  // Экспорт резервной копии

  $('#exportBtn').addEventListener('click', () => {
    const blob = new Blob(
      [JSON.stringify(state, null, 2)],
      { type: 'application/json' }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');

    link.href = url;
    link.download = 'teamflow-backup.json';
    link.click();

    URL.revokeObjectURL(url);

    showToast('Резервная копия подготовлена');
  });

  // Сброс демонстрационных данных

  $('#resetBtn').addEventListener('click', () => {
    if (
      !confirm(
        'Сбросить изменения и восстановить демонстрационные данные?'
      )
    ) {
      return;
    }

    state = makeInitialState();
    selectedProject = 'all';

    saveState();
    render();

    showToast('Демо-данные восстановлены');
  });

  // Уведомления и профиль

  $('#notificationsBtn').addEventListener('click', () => {
    showToast('Пока новых уведомлений нет');
  });

  $('#profileMenuBtn').addEventListener('click', () => {
    showToast('Профиль администратора');
  });

  $('#menuBtn').addEventListener('click', () => {
    $('#sidebar').classList.toggle('open');
  });

  // Закрытие модальных окон

  $$('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', event => {
      if (event.target === backdrop) {
        closeModal(backdrop.id);
      }
    });
  });

  $$('[data-close]').forEach(button => {
    button.addEventListener('click', () => {
      closeModal(button.dataset.close);
    });
  });

  // Горячие клавиши

  document.addEventListener('keydown', event => {
    if (
      (event.metaKey || event.ctrlKey) &&
      event.key.toLowerCase() === 'k'
    ) {
      event.preventDefault();
      $('#globalSearch').focus();
    }

    if (event.key === 'Escape') {
      $$('.modal-backdrop:not(.hidden)').forEach(modal => {
        closeModal(modal.id);
      });
    }
  });

  // Первый запуск приложения

  render();

})();
