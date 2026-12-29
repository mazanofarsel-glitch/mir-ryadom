const form = document.querySelector('#finder-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const budget = Number(document.querySelector('#budget').value);
    const style = document.querySelector('#style').value;
    const names = {sea: 'Грецию или побережье', city: 'Италию и города Европы', nature: 'Альпы и природные маршруты'};
    document.querySelector('#recommendation').textContent = budget > 0
      ? `Подбор готов: при бюджете ${budget.toLocaleString('ru-RU')} € рекомендуем рассмотреть ${names[style]}. Это демонстрационная рекомендация.`
      : 'Укажи корректный бюджет, чтобы получить рекомендацию.';
  });
}