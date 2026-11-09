import React from "react";

type ClickButtonState = {
  className: string;
  label: string;
};

// Об'єкт state описує внутрішній стан компонента. 
// Стан визначається всередині компонента і доступний тільки з компонента. 
// На відміну від props, значення в state можна змінювати.

export default class ClickButton extends React.Component<{}, ClickButtonState> {
  // Ініціалізація state через поле класу (без constructor)
  state: ClickButtonState = {
    className: "off",
    label: "Вимкнено",
  };

  // Стрілочний метод — контекст this зберігається автоматично
  press = (e: React.MouseEvent<HTMLButtonElement>) => {
    console.log(e);

    this.setState((prevState) => ({
      className: prevState.className === "off" ? "on" : "off",
      label: prevState.label === "Вимкнено" ? "Увімкнено" : "Вимкнено",
    }));
  };

  render() {
    console.log("render");

    return (
      <button onClick={this.press} className={`modern-toggle ${this.state.className}`}>
        {this.state.label}
      </button>
    );
  }
}