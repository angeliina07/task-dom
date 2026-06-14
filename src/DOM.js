export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i++) {
        const element = document.createElement(tag);
        element.textContent = content;
        document.body.appendChild(element);
    }
}

export function generateTree(childrenCount, level, currentLevel = 1) {
    const div = document.createElement('div');
    div.className = `item_${currentLevel}`;

    if (currentLevel < level) {
        for (let i = 0; i < childrenCount; i++) {
            const child = generateTree(childrenCount, level, currentLevel + 1);
            div.appendChild(child);
        }
    }

    return div;
}

export function replaceNodes() {
    const tree = generateTree(2, 3);

    function replace(node) {
        if (node.classList && node.classList.contains('item_2')) {
            const section = document.createElement('section');
            section.className = node.className;
            while (node.firstChild) {
                section.appendChild(node.firstChild);
            }
            node.parentNode.replaceChild(section, node);
            return section;
        }

        if (node.children) {
            for (let i = 0; i < node.children.length; i++) {
                replace(node.children[i]);
            }
        }

        return node;
    }

    return replace(tree);
}
