(function(){
'use strict';
angular.module('creditCardApp').factory('ApiService',['$http','$q',function($http,$q){
var baseUrl='/api';
var service={get:get,post:post};
return service;
function get(endpoint){
var deferred=$q.defer();
$http.get(baseUrl+endpoint).then(function(response){
deferred.resolve(response.data);
},function(error){
console.error('API Error:',error);
deferred.reject(error);
});
return deferred.promise;
}
function post(endpoint,data){
var deferred=$q.defer();
$http.post(baseUrl+endpoint,data).then(function(response){
deferred.resolve(response.data);
},function(error){
console.error('API Error:',error);
deferred.reject(error);
});
return deferred.promise;
}
}]);
})();