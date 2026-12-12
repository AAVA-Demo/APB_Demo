(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var factory={};
factory.getAllCards=function(){
var deferred=$q.defer();
var config={headers:{Authorization:'Bearer '+AuthService.getToken()}};
$http.get('/api/creditcards',config).then(function(response){
deferred.resolve(response.data||[]);
},function(err){
deferred.reject(err);
});
return deferred.promise;
};
return factory;
}]);
})();