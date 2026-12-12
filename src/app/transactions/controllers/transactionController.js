(function(){
'use strict';
angular.module('creditCardApp').controller('transactionController',['$scope','transactionService','transactionFilterService','cardAnalyticsService','creditCardDataFactory',function($scope,transactionService,transactionFilterService,cardAnalyticsService,creditCardDataFactory){
$scope.transactions=[];
$scope.filteredTransactions=[];
$scope.cards=[];
$scope.cardSpendSummary=[];
$scope.filters={cardId:'',fromDate:'',toDate:''};
$scope.sortField='transactionDate';
$scope.sortReverse=true;
$scope.error=null;
transactionService.getAllTransactions().then(function(transactions){
$scope.transactions=transactions;
$scope.filteredTransactions=transactions;
}).catch(function(err){
$scope.error='Failed to load transactions';
});
creditCardDataFactory.fetchAllCards().then(function(cards){
$scope.cards=cards;
}).catch(function(err){
$scope.error='Failed to load card data';
});
cardAnalyticsService.getCardSpendSummary().then(function(summary){
$scope.cardSpendSummary=summary;
}).catch(function(err){
$scope.error='Failed to load card analytics';
});
$scope.applyFilters=function(){
$scope.filteredTransactions=transactionFilterService.applyFilters($scope.transactions,$scope.filters);
};
$scope.sortBy=function(field){
if($scope.sortField===field){
$scope.sortReverse=!$scope.sortReverse;
}else{
$scope.sortField=field;
$scope.sortReverse=false;
}
};
}]);
})();