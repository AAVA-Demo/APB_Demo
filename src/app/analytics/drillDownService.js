(function(){
'use strict';
angular.module('creditCardApp').service('drillDownService',['transactionDataFactory',function(transactionDataFactory){
var self=this;
self.drillDown=function(category){
return transactionDataFactory.getTransactionsByCategory(category);
};
}]);
})();