function wrapWordsInInitSpans(block) {
  const initSpanList = block.querySelectorAll('span');

  initSpanList.forEach(initSpan => {
    const classes = Array.from(initSpan.classList); // сохраняем оригинальные классы

    const parts = initSpan.textContent.split(/(\s+)/);

    parts.forEach(part => {
      if (part.trim()) {
        const span = document.createElement('span');
        span.className = classes.join(' ');
        span.textContent = part;
        block.insertBefore(span, initSpan);
      } else {
        block.insertBefore(document.createTextNode(part), initSpan);
      }
    });

    initSpan.remove(); // удаляем старый span
  });
}

function wrapRemainingWords(block) {
  function processNode(node) {
    // обрабатываем только текстовые узлы, которые не внутри спана
    if (node.nodeType === Node.TEXT_NODE && node.parentNode.tagName !== 'SPAN') {
      const parts = node.textContent.split(/(\s+)/);
      const fragment = document.createDocumentFragment();

      parts.forEach(part => {
        if (part.trim()) {
          const span = document.createElement("span");
          span.className = "page__animation d-inline-block";
          span.dataset.leaving = "half-slide-to-element-top";
          span.dataset.entering = "half-slide-from-element-top";
          span.textContent = part;
          fragment.appendChild(span);
        } else {
          fragment.appendChild(document.createTextNode(part));
        }
      });

      node.replaceWith(fragment);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(processNode);
    }
  }

  Array.from(block.childNodes).forEach(processNode);

  // Проставляем page__animation всем span внутри блока
  block.querySelectorAll('span').forEach(span => {
    if (!span.classList.contains('page__animation')) {
      span.classList.add('page__animation', 'd-inline-block');
      span.dataset.leaving = "half-slide-to-element-top";
      span.dataset.entering = "half-slide-from-element-top";
    }
  });
}


function splitSpansIntoLines(block) {
  requestAnimationFrame(() => {
    const nodes = Array.from(block.childNodes);
    let lines = [];
    let currentLineTop = null;
    let currentLine = [];

    nodes.forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) {
        // текстовые узлы оставляем на месте
        currentLine.push(node);
      } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'SPAN') {
        const rect = node.getBoundingClientRect();
        const top = Math.round(rect.top);

        if (currentLineTop === null) {
          currentLineTop = top;
        }

        // если спан на новой линии, сохраняем предыдущую линию
        if (Math.abs(top - currentLineTop) > 1) {
          if (currentLine.length) {
            lines.push(currentLine);
          }

          currentLine = [];
          currentLineTop = top;
        }

        currentLine.push(node);
      }
    });

    if (currentLine.length) {
      lines.push(currentLine);
    }

    // Очищаем блок и вставляем линии
    block.innerHTML = '';
    lines.forEach(lineNodes => {
      const lineWrapper = document.createElement('span');
      lineWrapper.className = 'd-inline-block overflow-hidden';
      lineNodes.forEach(n => lineWrapper.appendChild(n));
      block.appendChild(lineWrapper);
    });
  });
}

function wrapWordsAndSplitLines(block) {
  wrapWordsInInitSpans(block);
  wrapRemainingWords(block);
  setTimeout(() => {
    splitSpansIntoLines(block);
  }, 150);
  block.dataset.wrapped = '1';
}

function initWrapper() {
  const blocks = document.querySelectorAll(".js-wrap-words");

  blocks.forEach(block => {
    if (!block?.dataset.wrapped) {
      wrapWordsAndSplitLines(block);
    }
  });
}

document.addEventListener('DOMContentLoaded', initWrapper);
document.addEventListener('beforePageTransition', initWrapper);


