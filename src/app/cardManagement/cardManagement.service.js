(function(){
'use strict';
angular.module('cardManagement').service('CardManagementService',['$q','CreditCardDataService','TransactionService',function($q,CreditCardDataService,TransactionService){
var vm=this;
vm.cardCache=null;
vm.selectedCardId=null;
vm.loadAllCards=function(){
if(vm.cardCache){
var deferred=$q.defer();
deferred.resolve(vm.cardCache);
return deferred.promise;
}
return CreditCardDataService.getAllCards().then(function(response){
vm.cardCache=response.data;
return vm.cardCache;
});
};
vm.selectCard=function(cardId){
vm.selectedCardId=cardId;
var deferred=$q.defer();
$q.all({
card:CreditCardDataService.getCardById(cardId),
spending:TransactionService.getCardSpending(cardId)
}).then(function(results){
var combined=angular.extend({},results.card.data,results.spending.data);
deferred.resolve(combined);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.getSelectedCardId=function(){
return vm.selectedCardId;
};
}]);
})();