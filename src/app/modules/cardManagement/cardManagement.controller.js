(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['cardManagementService','cardComparisonService','$scope',function(cardManagementService,cardComparisonService,$scope){
const vm=this;
vm.cards=[];
vm.comparisonData=[];
vm.loading=true;
vm.showComparison=false;
vm.init=function(){
cardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
$scope.$apply();
});
};
vm.compareCards=function(){
vm.comparisonData=cardComparisonService.analyzeCards(vm.cards);
vm.showComparison=true;
};
vm.hideComparison=function(){
vm.showComparison=false;
};
vm.init();
}]);
})();