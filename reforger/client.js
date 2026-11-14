window.__ModuleLoader__.load({
  id: '@playground/reforger',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useState } = React;
    const KIND = 'reforger';
    const ID = '@playground/reforger';
    let remote;
    let locale;
    let t = (key) => key;

    const styles = `
      .ms-root { color: var(--dsw-alias-label-primary); font: inherit; }
      .ms-root h1 { font-size: 20px; line-height: 1.3; margin: 0 0 6px; font-weight: 650; }
      .ms-root h2 { font-size: 14px; margin: 24px 0 4px; font-weight: 600; }
      .ms-root p { line-height: 1.45; margin: 0; max-width: 72ch; }
      .ms-sub { font-size: 12px; color: var(--dsw-alias-label-secondary); margin-bottom: 4px !important; }
      .ms-root ul { list-style: none; padding: 0; margin: 0; max-width: 760px; }
      .ms-root li { padding: 12px 0; border-top: 1px solid var(--dsw-alias-border-l1); }
      .ms-root li:first-child { border-top: 0; }
      .ms-row { display: flex; justify-content: space-between; gap: 12px; align-items: baseline; }
      .ms-name { font-weight: 550; overflow-wrap: anywhere; min-width: 0; }
      .ms-state { font-size: 12px; white-space: nowrap; color: var(--dsw-alias-label-secondary); display: inline-flex; align-items: center; gap: 6px; }
      .ms-state.bad { color: var(--dsw-alias-state-error-primary); }
      .ms-dot { width: 8px; height: 8px; border-radius: 50%; flex: none; background: var(--dsw-alias-label-secondary); }
      .ms-dot.ok { background: var(--dsw-alias-state-success-primary); }
      .ms-dot.bad { background: var(--dsw-alias-state-error-primary); }
      .ms-dot.warn { background: var(--dsw-alias-state-warn-primary); }
      .ms-empty { padding: 12px 0; color: var(--dsw-alias-label-secondary); }
      .ms-count { font-size: 12px; color: var(--dsw-alias-label-secondary); margin-bottom: 4px !important; }
      .ms-legend { font-size: 12px; color: var(--dsw-alias-label-secondary); margin-top: 12px !important; }
      .ms-error { color: var(--dsw-alias-state-error-primary); margin: 8px 0; }
      .ms-switch { font: inherit; color: inherit; background: transparent; border: 1px solid var(--dsw-alias-label-secondary); border-radius: 999px; width: 40px; height: 24px; padding: 2px; cursor: pointer; flex: none; }
      .ms-switch span { display: block; width: 18px; height: 18px; border-radius: 50%; background: var(--dsw-alias-label-secondary); transition: transform 120ms ease; }
      .ms-switch[aria-checked='true'] { border-color: var(--dsw-alias-brand-primary); }
      .ms-switch[aria-checked='true'] span { background: var(--dsw-alias-brand-primary); transform: translateX(16px); }
      .ms-switch[aria-busy='true'] { opacity: 0.6; }
      .ms-switch:disabled { opacity: 0.45; cursor: default; }
      .ms-switch:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      @media (prefers-reduced-motion: reduce) { .ms-switch span { transition: none; } }
      .ms-path { font-size: 11px; color: var(--dsw-alias-label-secondary); margin-top: 2px; overflow-wrap: anywhere; }
      .ms-badge { font-size: 11px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 999px; padding: 1px 8px; color: var(--dsw-alias-label-secondary); white-space: nowrap; flex: none; align-self: center; }
      .ms-tools { display: flex; gap: 8px; align-items: center; margin: 10px 0 4px; flex-wrap: wrap; }
      .ms-search { flex: 1 1 160px; min-width: 140px; max-width: 340px; font: inherit; font-size: 13px; color: inherit; background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; padding: 5px 10px; }
      .ms-search:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .ms-filters { display: flex; gap: 6px; }
      .ms-chip { font: inherit; font-size: 12px; color: var(--dsw-alias-label-secondary); background: transparent; border: 1px solid var(--dsw-alias-border-l1); border-radius: 999px; padding: 3px 10px; cursor: pointer; min-height: 24px; }
      .ms-chip.is-active { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-brand-primary); }
      .ms-chip:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .ms-row-button { width: 100%; text-align: left; font: inherit; color: inherit; background: transparent; border: 0; padding: 0; cursor: pointer; }
      .ms-row-button:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; border-radius: 4px; }
      .ms-desc { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; margin-top: 2px !important; }
      .ms-desc.is-open { display: block; -webkit-line-clamp: none; overflow: visible; }
      .ms-panel { height: 100%; overflow: auto; box-sizing: border-box; padding: 20px; }
      .ms-section { padding: 4px 0; }
    `;

    function statusLabel(status) {
      if (status.state === 'connected') return t('connected');
      if (status.state === 'disabled') return t('disabled');
      if (status.state === 'connecting') return t('connecting');
      if (status.state === 'reconnecting') return t('reconnecting');
      if (status.state === 'waiting-credentials') return t('waitingCredentials');
      if (status.state === 'closed') return t('disconnected');
      return t('failed');
    }

    function statusTone(status) {
      if (status.state === 'connected') return 'ok';
      if (status.state === 'failed' || status.state === 'closed') return 'bad';
      if (status.state === 'waiting-credentials') return 'warn';
      return 'off';
    }

    function packageNameOf(moduleName) {
      const parts = String(moduleName || '').split('/');
      return parts[0].startsWith('@') ? `${parts[0]}/${parts[1]}` : parts[0];
    }

    function useExternalPlugins() {
      const [, setLocaleRevision] = useState(0);
      const [plugins, setPlugins] = useState([]);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState('');
      const [pending, setPending] = useState('');
      const [notice, setNotice] = useState('');

      useEffect(() => locale?.subscribe(() => setLocaleRevision((value) => value + 1)), []);

      useEffect(() => {
        let active = true;
        async function load() {
          try {
            let result;
            try {
              result = await remote.pluginInventory.list();
            } catch {
              result = await remote.pluginInventory.list({});
            }
            const entries = result?.entries ?? result?.value?.entries ?? [];
            if (!active) return;
            const groups = new Map();
            for (const entry of entries) {
              const entryId = String(entry.entryId);
              let name = packageNameOf(entry.moduleName);
              if (name === '@deepseek-ai' || name.startsWith('@deepseek-ai/')) continue;
              // Linked local bundles surface as a generic loader row; recover the id suffix as the name.
              if (name === 'cordis:include' || entryId.startsWith('include:') || entryId.startsWith('cordis:')) {
                const suffix = entryId.match(/([A-Za-z0-9._-]+)$/);
                if (!suffix || entryId === suffix[0]) continue;
                name = suffix[1];
              }
              const group = groups.get(name) || { name, title: null, description: null, icon: null, entryIds: [], enabledCount: 0, diagnostic: null };
              if (entry.meta?.title && !group.title) group.title = typeof entry.meta.title === 'string' ? entry.meta.title : (entry.meta.title.en ?? Object.values(entry.meta.title)[0]);
              if (entry.meta?.description && !group.description) group.description = typeof entry.meta.description === 'string' ? entry.meta.description : (entry.meta.description.en ?? Object.values(entry.meta.description)[0]);
              if (entry.meta?.icon && !group.icon) group.icon = entry.meta.icon;
              if (entry.diagnostic && !group.diagnostic) group.diagnostic = entry.diagnostic;
              group.entryIds.push(entry.entryId);
              if (entry.enabled) group.enabledCount += 1;
              groups.set(name, group);
            }
            setPlugins([...groups.values()].sort((a, b) => a.name.localeCompare(b.name)));
          } catch (cause) {
            if (active) setError(cause?.message || String(cause));
          } finally {
            if (active) setLoading(false);
          }
        }
        load();
        return () => { active = false; };
      }, []);

      const toggle = async (plugin, next) => {
        if (pending) return;
        setPending(plugin.name);
        setNotice('');
        try {
          let applied = 'applied';
          for (const entryId of plugin.entryIds) {
            const result = await remote.pluginManager.setPluginEnabled(entryId, next);
            applied = result?.application ?? applied;
          }
          if (applied === 'restart-required') setNotice(t('restartRequired'));
          else if (applied === 'failed' || applied === 'cancelled') setNotice(t('applyFailed'));
        } catch (cause) {
          setNotice(cause?.message || String(cause));
        } finally {
          setPending('');
          setPlugins((current) => current.map((item) => (
            item.name === plugin.name
              ? { ...item, enabledCount: next ? item.entryIds.length : 0 }
              : item
          )));
        }
      };

      return { plugins, loading, error, pending, notice, toggle };
    }

    function useMcpServers() {
      const [, setLocaleRevision] = useState(0);
      const [servers, setServers] = useState([]);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState('');
      const [settingsNamespace, setSettingsNamespace] = useState(null);
      const [pending, setPending] = useState('');

      useEffect(() => locale?.subscribe(() => setLocaleRevision((value) => value + 1)), []);

      useEffect(() => {
        const controller = new AbortController();
        let active = true;

        async function watch() {
          try {
            for await (const list of remote.mcpManager.watch(controller.signal)) {
              if (active) {
                setServers(Array.isArray(list) ? list : []);
                setLoading(false);
              }
            }
          } catch (cause) {
            if (active && !controller.signal.aborted) setError(cause?.message || String(cause));
          } finally {
            if (active) setLoading(false);
          }
        }

        async function findNamespace() {
          try {
            const described = await remote.settings.describe();
            const owner = described?.namespaces?.find(
              (entry) => entry.value && typeof entry.value === 'object' && entry.value.servers,
            );
            if (active) setSettingsNamespace(owner ? owner.ns : null);
          } catch {
            if (active) setSettingsNamespace(null);
          }
        }

        watch();
        findNamespace();
        return () => {
          active = false;
          controller.abort();
        };
      }, []);

      const toggle = async (name, next) => {
        if (pending) return;
        setPending(name);
        setError('');
        // The manager's settings namespace is its Loader entry id, but describe()
        // can miss it; fall back to the known ids in order.
        const candidates = settingsNamespace ? [settingsNamespace] : ['mcp-manager', 'mcp'];
        let lastError = '';
        for (const ns of candidates) {
          try {
            await remote.settings.mutate(ns, [
              { op: 'set', path: ['servers', name, 'enabled'], value: next },
            ], undefined);
            setSettingsNamespace(ns);
            setPending('');
            return;
          } catch (cause) {
            lastError = cause?.message || String(cause);
          }
        }
        setError(lastError || t('noNamespace'));
        setPending('');
      };

      return { servers, loading, error, settingsNamespace, pending, toggle };
    }

    function McpSection() {
      const { servers, loading, error, settingsNamespace, pending, toggle } = useMcpServers();
      const [query, setQuery] = useState('');
      const needle = query.trim().toLowerCase();
      const visible = servers.filter((server) => !needle || server.name.toLowerCase().includes(needle));

      return h('section', { className: 'ms-root ms-section' },
        h('h2', null, t('mcpTitle')),
        h('p', { className: 'ms-sub' }, t('mcpSubtitle')),
        error ? h('p', { className: 'ms-error', role: 'alert' }, error) : null,
        servers.length ? h('div', { className: 'ms-tools' },
          h('input', {
            className: 'ms-search',
            type: 'search',
            placeholder: t('mcpSearch'),
            value: query,
            onChange: (event) => setQuery(event.target.value),
            'aria-label': t('mcpSearch'),
          })
        ) : null,
        servers.length && needle ? h('p', { className: 'ms-count', role: 'status' }, `${visible.length} / ${servers.length} ${t('mcpCount')}`) : null,
        visible.length ? h('ul', null, visible.map((server) => {
          const enabled = server.status?.state !== 'disabled';
          const tone = statusTone(server.status || {});
          return h('li', { key: server.name },
            h('div', { className: 'ms-row' },
              h('div', null,
                h('div', { className: 'ms-name' }, server.name),
                h('div', { className: `ms-state ${tone}` },
                  h('span', { className: `ms-dot ${tone}`, 'aria-hidden': 'true' }),
                  statusLabel(server.status || {})
                )
              ),
              h('button', {
                type: 'button',
                className: 'ms-switch',
                role: 'switch',
                'aria-checked': enabled ? 'true' : 'false',
                'aria-busy': pending === server.name ? 'true' : 'false',
                'aria-label': `${t('toggle')} ${server.name}`,
                disabled: false,
                onClick: () => toggle(server.name, !enabled),
              }, h('span', null))
            )
          );
        })) : h('p', { className: 'ms-empty' }, loading ? t('loading') : t('noServers')),
        !loading && !settingsNamespace ? h('p', { className: 'ms-legend' }, t('noNamespace')) : null);
    }

    function SkillsPanel({ sessionId, useWorkspaces }) {
      const [, setLocaleRevision] = useState(0);
      const [skills, setSkills] = useState([]);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState('');
      const [query, setQuery] = useState('');
      const [scopeFilter, setScopeFilter] = useState('all');
      const [expanded, setExpanded] = useState(null);

      const workspacePath = useWorkspaces
        ? useWorkspaces((snapshot) => snapshot.items.find((item) => item.sessionIds?.includes(sessionId))?.path)
        : undefined;

      useEffect(() => locale?.subscribe(() => setLocaleRevision((value) => value + 1)), []);

      useEffect(() => {
        const controller = new AbortController();
        let active = true;

        async function load() {
          try {
            const raw = await remote.skills.list({ sessionId });
            const value = raw && typeof raw === 'object' && 'skills' in raw ? raw : raw?.value ?? raw;
            if (active) setSkills(Array.isArray(value?.skills) ? value.skills : []);
          } catch (cause) {
            if (active && !controller.signal.aborted) setError(cause?.message || String(cause));
          } finally {
            if (active) setLoading(false);
          }
        }

        load();
        return () => {
          active = false;
          controller.abort();
        };
      }, [sessionId]);

      const scopeOf = (path) => {
        // No path means the Host does not expose a user-installed file:
        // the skill ships with DSH or a plugin (e.g. dsh-skill-office).
        if (!path) return 'bundled';
        const normalized = String(path).replace(/\\/g, '/').replace(/\/+$/, '').toLowerCase();
        if (normalized.includes('/app.asar') || normalized.includes('/resources/app/')) return 'bundled';
        if (normalized.includes('/.dsh/skills/') || normalized.includes('/.agents/skills/')) return 'global';
        if (workspacePath) {
          const root = String(workspacePath).replace(/\\/g, '/').replace(/\/+$/, '').toLowerCase();
          if (normalized.startsWith(`${root}/`)) return 'workspace';
          return 'global';
        }
        return null;
      };

      const needle = query.trim().toLowerCase();
      const withScope = skills.map((skill) => ({ ...skill, scope: scopeOf(skill.path) }));
      const visible = withScope.filter((skill) => {
        if (scopeFilter !== 'all' && skill.scope !== scopeFilter) return false;
        if (!needle) return true;
        return skill.name.toLowerCase().includes(needle)
          || (skill.description || '').toLowerCase().includes(needle);
      });
      const toggleExpanded = (name) => setExpanded((current) => (current === name ? null : name));

      return h('main', { className: 'ms-root ms-panel' },
        h('style', null, styles),
        h('h1', null, t('skillsTitle')),
        h('p', { className: 'ms-sub' }, t('skillsSubtitle')),
        error
          ? h('p', { className: 'ms-error', role: 'alert' }, error)
          : h('div', null,
            skills.length && !loading ? h('div', { className: 'ms-tools' },
              h('input', {
                className: 'ms-search',
                type: 'search',
                placeholder: t('searchPlaceholder'),
                value: query,
                onChange: (event) => setQuery(event.target.value),
                'aria-label': t('searchPlaceholder'),
              }),
              h('div', { className: 'ms-filters', role: 'group', 'aria-label': t('filterLabel') },
                ['all', 'global', 'workspace', 'bundled'].map((value) => h('button', {
                  key: value,
                  type: 'button',
                  className: `ms-chip${scopeFilter === value ? ' is-active' : ''}`,
                  'aria-pressed': scopeFilter === value ? 'true' : 'false',
                  onClick: () => setScopeFilter(value),
                }, t(value === 'all' ? 'filterAll' : value)))
              )
            ) : null,
            h('p', { className: 'ms-count', role: 'status' },
              loading ? t('loading') : (needle || scopeFilter !== 'all')
                ? `${visible.length} / ${skills.length} ${t('count')}`
                : `${skills.length} ${t('count')}`),
            visible.length ? h('ul', null, visible.map((skill) => {
              const isOpen = expanded === skill.name;
              return h('li', { key: skill.name },
                h('button', {
                  type: 'button',
                  className: 'ms-row ms-row-button',
                  'aria-expanded': isOpen ? 'true' : 'false',
                  onClick: () => toggleExpanded(skill.name),
                },
                  h('div', { className: 'ms-name' }, skill.name),
                  skill.scope ? h('span', { className: 'ms-badge' }, t(skill.scope)) : null
                ),
                skill.description ? h('p', { className: isOpen ? 'ms-desc is-open' : 'ms-desc' }, skill.description) : null,
                isOpen && skill.path ? h('div', { className: 'ms-path' }, skill.path) : null
              );
            })) : h('p', { className: 'ms-empty' }, loading ? t('loading') : (needle || scopeFilter !== 'all') ? t('noMatches') : t('noSkills')),
            skills.length ? h('p', { className: 'ms-legend' }, t('legend')) : h('p', { className: 'ms-legend' }, t('emptyHint')),
            !workspacePath ? h('p', { className: 'ms-legend' }, t('scopeUnknown')) : null
          )
      );
    }

    function PluginsSection() {
      const { plugins, loading, error, pending, notice, toggle } = useExternalPlugins();
      const [query, setQuery] = useState('');
      const needle = query.trim().toLowerCase();
      const visible = plugins.filter((plugin) => !needle
        || plugin.name.toLowerCase().includes(needle)
        || (plugin.title || '').toLowerCase().includes(needle)
        || (plugin.description || '').toLowerCase().includes(needle));

      return h('section', { className: 'ms-root ms-section' },
        h('h2', null, t('pluginsTitle')),
        h('p', { className: 'ms-sub' }, t('pluginsSubtitle')),
        error ? h('p', { className: 'ms-error', role: 'alert' }, error) : null,
        notice ? h('p', { className: 'ms-legend', role: 'status' }, notice) : null,
        plugins.length ? h('div', { className: 'ms-tools' },
          h('input', {
            className: 'ms-search',
            type: 'search',
            placeholder: t('pluginsSearch'),
            value: query,
            onChange: (event) => setQuery(event.target.value),
            'aria-label': t('pluginsSearch'),
          })
        ) : null,
        h('p', { className: 'ms-count', role: 'status' },
          loading ? t('loading') : `${visible.length} / ${plugins.length} ${t('pluginsCount')}`),
        visible.length ? h('ul', null, visible.map((plugin) => {
          const enabled = plugin.enabledCount > 0;
          return h('li', { key: plugin.name },
            h('div', { className: 'ms-row' },
              h('div', { className: 'ms-name' }, plugin.title || plugin.name),
              h('button', {
                type: 'button',
                className: 'ms-switch',
                role: 'switch',
                'aria-checked': enabled ? 'true' : 'false',
                'aria-busy': pending === plugin.name ? 'true' : 'false',
                'aria-label': `${t('toggle')} ${plugin.title || plugin.name}`,
                disabled: pending === plugin.name,
                onClick: () => toggle(plugin, !enabled),
              }, h('span', null))
            ),
            h('div', { className: 'ms-path' }, plugin.name),
            plugin.description ? h('p', { className: 'ms-desc' }, plugin.description) : null,
            plugin.diagnostic ? h('p', { className: 'ms-error' }, plugin.diagnostic) : null
          );
        })) : h('p', { className: 'ms-empty' }, loading ? t('loading') : (needle ? t('noMatches') : t('noPlugins')))
      );
    }

    function McpSettingsSection() {
      return h('div', { className: 'ms-root' }, h('style', null, styles),
        h(McpSection, null),
        h(PluginsSection, null)
      );
    }

    return {
      inject: ['slots', 'sidebarRightTabs', 'remote', 'remote.mcpManager', 'remote.skills', 'remote.settings', 'remote.pluginInventory', 'remote.pluginManager', 'locale'],
      apply(ctx) {
        remote = ctx.remote;
        locale = ctx.locale;
        t = locale.bind(ID);
        ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
          name: 'sidebar.right.pane.tab', key: ID, locale: ID,
        }, SkillsPanel));
        ctx.effect(() => {
          const disposeEn = locale.register(ID, 'en', {
            nav: 'MCP & Plugins',
            mcpTitle: 'MCP servers',
            mcpSubtitle: 'Turn a server on or off for the whole machine. This setting is global, not per workspace.',
            mcpSearch: 'Search servers…',
            mcpCount: 'servers',
            skillsTitle: 'Skills',
            skillsSubtitle: 'Skills this session can use, and where each one is installed.',
            count: 'skills',
            legend: 'User skills live in your own .dsh/skills or .agents/skills; This workspace lives inside the project.',
            emptyHint: 'If you just installed a skill, put it in .dsh/skills or .agents/skills and reopen this tab.',
            scopeUnknown: 'Workspace not known yet, so scope badges are hidden.',
            loading: 'Loading…',
            noServers: 'No MCP servers are managed yet.',
            noNamespace: 'Switches are unavailable: no MCP settings namespace was found.',
            noSkills: 'No skills are available to this session.',
            searchPlaceholder: 'Search skills…',
            filterLabel: 'Filter by scope',
            filterAll: 'All',
            noMatches: 'No skills match this search.',
            pluginsTitle: 'Installed plugins',
            pluginsSubtitle: 'Plugins you installed from outside DSH. Switches apply to the whole bundle.',
            pluginsSearch: 'Search plugins…',
            pluginsCount: 'plugins',
            noPlugins: 'No external plugins are installed.',
            restartRequired: 'Saved. Takes effect after the app restarts.',
            applyFailed: 'The change did not apply.',
            toggle: 'Turn on or off',
            connected: 'Connected', disabled: 'Off', connecting: 'Connecting', reconnecting: 'Reconnecting',
            waitingCredentials: 'Needs credentials', disconnected: 'Disconnected', failed: 'Failed',
            global: 'User', workspace: 'This workspace', bundled: 'Bundled',
          });
          const disposeSettings = ctx.slots.inject('settings.section', () => ctx.slots.register({
            name: 'settings.section',
            id: ID,
            order: 30,
            label: () => t('nav'),
            locale: ID,
          }, McpSettingsSection));
          const disposeTab = ctx.sidebarRightTabs.register({
            id: ID,
            kind: KIND,
            title: () => t('skillsTitle'),
            guide: [{ id: 'open', order: 80, title: () => t('skillsTitle'), description: () => t('skillsSubtitle') }],
          });
          return () => {
            disposeEn();
            disposeTab();
            disposeSettings();
          };
        });
      },
    };
  },
});
