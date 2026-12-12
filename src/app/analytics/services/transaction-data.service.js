(function(){
'use strict';
angular.module('creditCard.analytics').service('TransactionDataService',['TransactionApiFactory',function(TransactionApiFactory){
this.fetchTransactions=function(params){
return TransactionApiFactory.getTransactions(params).$promise;
};
}]);
})();