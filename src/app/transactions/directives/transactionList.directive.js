(function(){
'use strict';
angular.module('transactions.module').directive('transactionList',[function(){
return{restrict:'E',scope:{transactions:'=',onRowClick:'&'},templateUrl:'src/app/transactions/views/transaction-list-template.html'};
}]);
})();