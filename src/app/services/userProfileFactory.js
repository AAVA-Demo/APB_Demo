(function(){
'use strict';
angular.module('creditCardApp').factory('userProfileFactory',['$http','$q',function($http,$q){
var API_BASE='/api/user';
return{getUserProfile:function(){
return $http.get(API_BASE+'/profile').then(function(response){
return response.data;}).catch(function(error){
return $q.reject(error);});}};
}]);
})();