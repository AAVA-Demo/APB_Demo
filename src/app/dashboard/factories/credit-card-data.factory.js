(function(){
'use strict';
angular.module('creditCardDashboard').factory('CreditCardDataFactory',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
var factory={};
factory.getCards=function(){
var deferred=$q.defer();
$http.get(API_ENDPOINTS.CARDS).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();