var app = angular.module("studentApp", []);

app.controller("StudentController", function($scope) {
    $scope.student = {
        name: "Sayali Patil",
        age: 25,
        course: "Computer Science"
    };

    $scope.newStudent = {};

    $scope.updateStudent = function() {
        $scope.student.name = $scope.newStudent.name || $scope.student.name;
        $scope.student.age = $scope.newStudent.age || $scope.student.age;
        $scope.student.course = $scope.newStudent.course || $scope.student.course;
        $scope.newStudent = {};
    };
});