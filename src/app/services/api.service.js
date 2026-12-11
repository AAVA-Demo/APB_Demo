(function(){
'use strict';
angular.module('creditCardApp').service('ApiService',['$http','$q','$log',function($http,$q,$log){
var service=this;
var baseUrl='/api';
service.get=function(endpoint){
var deferred=$q.defer();
$http.get(baseUrl+endpoint).then(function(response){
deferred.resolve(response.data);
}).catch(function(error){
$log.error('API GET error:',error);
deferred.reject(error);
});
return deferred.promise;
};
service.post=function(endpoint,data){
var deferred=$q.defer();
$http.post(baseUrl+endpoint,data).then(function(response){
deferred.resolve(response.data);
}).catch(function(error){
$log.error('API POST error:',error);
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();