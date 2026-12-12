(function(){
'use strict';
angular.module('creditCardApp').service('CategorizationService',[function(){
this.categorizeTransactions=function(transactions){
return transactions;
};
}]);
})();