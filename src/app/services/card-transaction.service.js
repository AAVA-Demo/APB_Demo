(function(){
'use strict';
angular.module('creditCardApp').service('CardTransactionService',['ApiFactory','$q',function(ApiFactory,$q){
this.getCardSpendingSummaries=function(){
return ApiFactory.get('/api/cards/spending').then(function(data){
return data.summaries||[];
},function(error){
return $q.reject(error);
});
};
this.getCardTransactions=function(cardId){
return ApiFactory.get('/api/cards/'+cardId+'/transactions').then(function(data){
return data.transactions||[];
},function(error){
return $q.reject(error);
});
};
}]);
})();