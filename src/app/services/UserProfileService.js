(function(){
'use strict';
angular.module('creditCardApp').factory('UserProfileService',['$http','AuthService',function($http,AuthService){
var apiBase='https://api.example.com';
function getUserCards(){
return $http.get(apiBase+'/api/users/me/cards',{headers:{'Authorization':'Bearer '+AuthService.getToken()}}).then(function(response){return response.data;});}
return{getUserCards:getUserCards};
}]);
})();