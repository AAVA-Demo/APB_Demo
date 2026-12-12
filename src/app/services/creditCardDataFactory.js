(function(){
'use strict';
angular.module('creditCardApp')
.factory('CreditCardDataFactory',['$http','$q',function($http,$q){
var factory={};
factory.fetchAllCards=function(){
var deferred=$q.defer();
$http.get('/api/cards').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
factory.getCardById=function(cardId){
var deferred=$q.defer();
$http.get('/api/cards/'+cardId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();