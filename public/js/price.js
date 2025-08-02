const cardContainer = document.currentScript.parentElement;
                const template = document.getElementById('priceCard');
                for (let i = 0; i < 6; i++) {
                    const clone = template.content.cloneNode(true);
                    cardContainer.appendChild(clone);
                }
                template.remove();
