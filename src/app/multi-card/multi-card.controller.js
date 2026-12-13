(function(){
'use strict';
angular.module('creditCard.multiCard').controller('MultiCardController',['$scope','CardDataService','CardComparisonService',function($scope,CardDataService,CardComparisonService){
var vm=this;
vm.cardPortfolio=null;
vm.loading=true;
vm.error=null;
vm.selectedCards=[];
vm.comparisonData=null;
vm.showComparison=false;
vm.init=function(){
CardDataService.getAllCards().then(function(portfolio){
vm.cardPortfolio=portfolio;
$scope.cardPortfolio=portfolio;
vm.loading=false;
},function(error){
vm.error='Failed to load card data';
vm.loading=false;
});
};
vm.toggleCardSelection=function(card){
var index=vm.selectedCards.findIndex(function(c){return c.cardId===card.cardId;});
if(index>-1){
vm.selectedCards.splice(index,1);
}else{
vm.selectedCards.push(card);
}
};
vm.compareCards=function(){
if(vm.selectedCards.length>1){
vm.comparisonData=CardComparisonService.compareCards(vm.selectedCards);
$scope.comparisonData=vm.comparisonData;
vm.showComparison=true;
}
};
vm.clearComparison=function(){
vm.selectedCards=[];
vm.comparisonData=null;
vm.showComparison=false;
};
vm.init();
}]);
})();