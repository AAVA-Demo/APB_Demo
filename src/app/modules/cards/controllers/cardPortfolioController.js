(function(){
'use strict';
angular.module('cardManagementModule').controller('CardPortfolioController',['CardManagementService','SpendAnalysisEngine','$scope',function(CardManagementService,SpendAnalysisEngine,$scope){
const vm=this;
vm.cards=[];
vm.summaries=[];
vm.loading=true;
vm.error=null;
vm.selectedCards=[];
vm.comparisonMode=false;
vm.loadCards=function(){
vm.loading=true;
vm.error=null;
CardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
vm.summaries=SpendAnalysisEngine.computeSummaries(cards);
vm.loading=false;
},function(err){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
};
vm.toggleComparison=function(){
vm.comparisonMode=!vm.comparisonMode;
if(!vm.comparisonMode){
vm.selectedCards=[];
}
};
vm.toggleCardSelection=function(card){
const idx=vm.selectedCards.indexOf(card);
if(idx>-1){
vm.selectedCards.splice(idx,1);
}else if(vm.selectedCards.length<3){
vm.selectedCards.push(card);
}
};
vm.isSelected=function(card){
return vm.selectedCards.indexOf(card)>-1;
};
vm.loadCards();
}]);
})();