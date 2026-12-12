(function(){
'use strict';
angular.module('dashboardModule').factory('creditCardDataService',['$http','$q',function($http,$q){
var apiBase='/api/cards';
function getAllCards(){
return $http.get(apiBase,{timeout:5000}).then(function(response){
return response.data;}).catch(function(error){
return $q.reject(error);});}
return{getAllCards:getAllCards};
}]);
})();