function changeColor() {
  let heading = document.getElementById('mainHeading');
  heading.style.color = 'blue';
};

function changeBackground() {
  if (document.body.style.backgroundColor === 'lightyellow') {
    document.body.style.backgroundColor = 'white';
  } else {
    document.body.style.backgroundColor = 'lightyellow';
  }
};

function changeFontSize() {
  let heading = document.getElementById('mainHeading');
  heading.style.fontSize = '40px';
};

function runForm() {
  let firstName = document.getElementById('fname').value;
  let lastName = document.getElementById('lname').value;
  let email = document.getElementById('email').value;

  if (firstName !== '' && lastName !== '' && email !== '') {
    alert('Hello, ' + firstName + ' ' + lastName + '. Your email ' + email + ' has been added to the mailing list');
  } else {
    alert('Please fill in all fields');
  }

  return false;
};

function checkWage() {
  let ageOptions = document.getElementsByName('ageRange');
  let selectedValue;

  for (let i = 0; i < ageOptions.length; i++) {
    if (ageOptions[i].checked) {
      selectedValue = ageOptions[i].value;
    }
  }

  let resultText;

  switch (selectedValue) {
    case '16-17':
      resultText = 'Your minimum wage is £4.81';
      break;
    case '18-20':
      resultText = 'Your minimum wage is £6.83';
      break;
    case '21-22':
      resultText = 'Your minimum wage is £9.18';
      break;
    case '23+':
      resultText = 'Your minimum wage is £9.50';
      break;
    default:
      resultText = 'Please select an age range';
  }

  document.getElementById('wageResult').textContent = resultText;
};

function toggleContent() {
  let content = document.getElementById('extraContent');
  content.hidden = !content.hidden;
};

function changeFontStyle() {
  let heading = document.getElementById('mainHeading');
  if (heading.style.fontStyle === 'italic') {
    heading.style.fontStyle = 'normal';
  } else {
    heading.style.fontStyle = 'italic';
  }
};

function toggleTheme() {
  if (document.body.style.backgroundColor === 'black') {
    document.body.style.backgroundColor = 'white';
    document.body.style.color = 'black';
  } else {
    document.body.style.backgroundColor = 'black';
    document.body.style.color = 'white';
  }
};

function addPost() {
  let name = document.getElementById('blogName').value;
  let title = document.getElementById('blogTitle').value;
  let body = document.getElementById('blogBody').value;
  let date = document.getElementById('blogDate').value;

  let newPost = '<h2>' + title + '</h2>' +
                '<p><strong>By ' + name + '</strong> — ' + date + '</p>' +
                '<p>' + body + '</p>' +
                '<hr>';

  document.getElementById('blogContainer').innerHTML += newPost;

  document.getElementById('blogName').value = '';
  document.getElementById('blogTitle').value = '';
  document.getElementById('blogBody').value = '';
  document.getElementById('blogDate').value = '';
  document.getElementById('blogPostSection').hidden = true;

}

function toggleBlogPost() {
  let formSection = document.getElementById('blogPostSection');
  formSection.hidden = !formSection.hidden;
}