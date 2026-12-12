(function(){
'use strict';
angular.module('creditCardApp').service('apiService',['$http','$q',function($http,$q){
const baseUrl='/api';
this.get=function(endpoint){
const deferred=$q.defer();
$http.get(baseUrl+endpoint).then(function(response){
deferred.resolve(response.data);
},function(error){
console.error('API Error:',error);
deferred.reject(error);
});
return deferred.promise;
};
this.post=function(endpoint,data){
const deferred=$q.defer();
$http.post(baseUrl+endpoint,data).then(function(response){
deferred.resolve(response.data);
},function(error){
console.error('API Error:',error);
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();