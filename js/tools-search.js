
// =====================================
// TOOLSY - SEARCH & CATEGORY FILTER
// =====================================

const ToolSearch = {

    search(query, category = "all") {
        const normalizedQuery = query.trim().toLowerCase();

        return window.toolsData.filter(tool => {
            const matchesSearch =
                tool.name.toLowerCase().includes(normalizedQuery) ||
                tool.description.toLowerCase().includes(normalizedQuery);

            const matchesCategory =
                category === "all" || tool.category === category;

            return matchesSearch && matchesCategory;
        });
    },

    getByCategory(category) {
        if (category === "all") {
            return window.toolsData;
        }

        return window.toolsData.filter(
            tool => tool.category === category
        );
    },

    getById(id) {
        return window.toolsData.find(tool => tool.id === id);
    }
};

// Make search available globally
window.ToolSearch = ToolSearch;
