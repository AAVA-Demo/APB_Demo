(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['$http','$q','DataRepositoryService',function($http,$q,DataRepositoryService){
var vm=this;
vm.getAllCards=function(){
var cached=DataRepositoryService.get('allCards');
if(cached){return $q.resolve(cached);}
var deferred=$q.defer();
$http.get('/api/cards')
.then(function(response){
DataRepositoryService.put('allCards',response.data);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.getCardDetails=function(cardIds){
var deferred=$q.defer();
$http.get('/api/cards',{params:{ids:cardIds.join(',')}})
.then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.getCardSpendAnalysis=function(cardId){
var deferred=$q.defer();
$http.get('/api/cards/'+cardId+'/spend')
.then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.getTransactions=function(){
var deferred=$q.defer();
$http.get('/api/transactions')
.then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();