(function(){
'use strict';
angular.module('creditCardApp').factory('ApiFactory',['$http','$q',function($http,$q){
var baseUrl='https://api.creditcard.demo/v1';
function get(endpoint,params){
var deferred=$q.defer();
$http.get(baseUrl+endpoint,{params:params}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
function post(endpoint,data){
var deferred=$q.defer();
$http.post(baseUrl+endpoint,data).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
return{get:get,post:post};
}]);
})();