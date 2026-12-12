(function(){
'use strict';
angular.module('creditCardApp').service('ApiGatewayService',['$http','$q',function($http,$q){
var baseUrl='/api';
this.get=function(endpoint){
var deferred=$q.defer();
$http.get(baseUrl+endpoint,{headers:{'Authorization':'Bearer '+sessionStorage.getItem('authToken')}})
.then(function(response){deferred.resolve(response.data);},function(error){deferred.reject(error);});
return deferred.promise;
};
this.post=function(endpoint,data){
var deferred=$q.defer();
$http.post(baseUrl+endpoint,data,{headers:{'Authorization':'Bearer '+sessionStorage.getItem('authToken')}})
.then(function(response){deferred.resolve(response.data);},function(error){deferred.reject(error);});
return deferred.promise;
};
}]);
})();