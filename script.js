 window.onload = function() {
      let password = prompt("Please enter password:");
      if(password === "Sir123"){
        alert("Welcome!");
        document.querySelector('.container').style.display = "block"; // Show content
      } else {
        alert("Wrong password! Access denied.");
        // Page ka content kabhi show nahi hoga
      }
    }