(function(){
'use strict';
angular.module('multiCardManagement').service('CardAnalyticsService',CardAnalyticsService);
function CardAnalyticsService(){
var vm=this;
vm.calculateUtilization=function(cards){
return cards.map(function(card){
if(card.totalCreditLimit>0){
card.utilizationPercentage=((card.currentBalance/card.totalCreditLimit)*100).toFixed(2);
}else{
card.utilizationPercentage=0;
}
return card;
});
};
}
})();