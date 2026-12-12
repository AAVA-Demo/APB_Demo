(function(){
'use strict';
angular.module('creditCard.categoryAnalysis').service('TransactionApiService',['TransactionDataService',function(TransactionDataService){
var self=this;
self.getTransactions=function(userId,cardId){
return TransactionDataService.getTransactions(userId,cardId);
};
}]);
})();