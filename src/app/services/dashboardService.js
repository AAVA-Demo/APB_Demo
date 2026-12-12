(function(){
'use strict';
angular.module('creditCardApp')
.service('dashboardService',['kpiAggregationService','cardDataFactory','$q',function(kpiAggregationService,cardDataFactory,$q){
var self=this;
self.loadKPIs=function(){
return cardDataFactory.fetchAllCardsData().then(function(cards){
return kpiAggregationService.computeKPIs(cards);
});
};
}]);
})();