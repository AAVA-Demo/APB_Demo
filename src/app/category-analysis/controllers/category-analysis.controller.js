(function(){
'use strict';
angular.module('app.categoryAnalysis').controller('CategoryAnalysisController',['$scope','TransactionCategorizationService','CardManagementService',function($scope,TransactionCategorizationService,CardManagementService){
const vm=this;
vm.categoryData=[];
vm.transactions=[];
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.filters={cardId:null,category:null,startDate:null,endDate:null};
function loadData(){
CardManagementService.getCards().then(function(cards){
vm.cards=cards;
return TransactionCategorizationService.getCategorizedSpending(vm.filters);
}).then(function(data){
vm.categoryData=data.categorySpend||[];
vm.transactions=data.transactions||[];
vm.loading=false;
},function(err){
vm.error='Failed to load category data';
vm.loading=false;
});
}
loadData();
vm.applyFilter=function(){
vm.loading=true;
TransactionCategorizationService.getCategorizedSpending(vm.filters).then(function(data){
vm.categoryData=data.categorySpend||[];
vm.transactions=data.transactions||[];
vm.loading=false;
},function(err){
vm.error='Failed to apply filter';
vm.loading=false;
});
};
vm.resetFilter=function(){
vm.filters={cardId:null,category:null,startDate:null,endDate:null};
vm.applyFilter();
};
}]);
})();