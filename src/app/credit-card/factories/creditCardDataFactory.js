(function(){
'use strict';
angular.module('creditCardModule').factory('CreditCardDataFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var factory={};
factory.getCardDetails=function(cardId){
var deferred=$q.defer();
$http.get(API_CONFIG.BASE_URL+API_CONFIG.ENDPOINTS.CARDS+'/'+cardId,{timeout:API_CONFIG.TIMEOUT,cache:true}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();