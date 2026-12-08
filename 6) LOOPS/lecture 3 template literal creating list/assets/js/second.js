var cl=console.log ;


var skillInfo = document.getElementById('skillList');
cl(skillInfo);


var skills = ['html', 'css', 'sass', 'javascript', 'angular'];

// cl(skills.length);

// cl(skills.length - 1);

var result = '<ul class="list-group">';

for (var i = 0; i < skills.length; i++) {
    // cl(skills[i]);

    result += "<li class='list-group-item'>" + skills[i] + "</li>";

    // result = "<li class='list-group-item'>" + html + "</li>";
}

result += '</ul>';

// cl(result);

skillInfo.innerHTML = result;