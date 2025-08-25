const res_type_option = document.querySelectorAll(".housing_type");

res_type_option.forEach((type_option, index) => {
  type_option.addEventListener("click", (e) => {
    res_type_option.forEach((type_option) => {
      type_option.style.border = "none";
    });
    type_option.style.border = "2px black solid";
  });
});

res_type_option.forEach((type_option) => {
  type_option.addEventListener("click", () => {
    res_type_option.forEach((res_choice) => {
      const selectedStatus = res_choice.querySelector(".selected_status");
      selectedStatus.style.display = "none";
    });

    const selected = type_option.querySelector(".selected_status");
    selected.style.display = "block";
  });
});

