(function(){
'use strict';
angular.module('creditCardApp')
.config(['$routeProvider',function($routeProvider){
$routeProvider.when('/transactions',{
templateUrl:'src/app/transactions/transaction-list.view.html',
controller:'TransactionController',
controllerAs:'vm'
});
}]);
})();