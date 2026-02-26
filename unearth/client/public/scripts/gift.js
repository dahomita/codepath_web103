const renderGift = async () => {
  const requestedID = parseInt(window.location.href.split("/").pop(), 10);

  const response = await fetch("/gifts");
  const data = await response.json();

  const giftContent = document.getElementById("gift-content");
  let gift;

  if (data) {
    gift = data.find((item) => item.id === requestedID);
  }

  if (gift) {
    document.getElementById("image").src = gift.image;
    document.getElementById("name").textContent = gift.name;
    document.getElementById("submittedBy").textContent =
      `Submitted by: ${gift.submittedBy}`;
    document.getElementById("submittedOn").textContent =
      `Submitted on: ${gift.submittedOn}`;
    document.getElementById("pricePoint").textContent =
      `Price: ${gift.pricePoint}`;
    document.getElementById("audience").textContent =
      `Audience: ${gift.audience}`;
    document.getElementById("description").textContent = gift.description;
    document.title = gift.name;
  } else {
    giftContent.innerHTML = "<h2>No Gifts Available 😞</h2>";
  }
};

renderGift();
