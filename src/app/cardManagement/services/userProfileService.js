(function(){
'use strict';
angular.module('cardManagementModule').factory('userProfileService',['$http','$q',function($http,$q){
var apiBase='/api/user/profile';
function getUserProfile(){
return $http.get(apiBase,{timeout:5000}).then(function(response){
return response.data;}).catch(function(error){
return $q.reject(error);});}
return{getUserProfile:getUserProfile};
}]);
})();