(function(){
'use strict';
angular.module('creditCardApp').directive('spendMeter',[function(){
return{restrict:'E',scope:{card:'='},template:'<div><div class="text-center"><strong>Monthly Spend</strong></div><div class="progress" style="margin-top:10px;"><div class="progress-bar progress-bar-info" role="progressbar" ng-style="{width:spendPercent+\'%\'}">{{card.monthlySpend | currency}}</div></div></div>',link:function(scope){
scope.$watch('card',function(card){
if(card&&card.totalLimit>0){
scope.spendPercent=Math.min(Math.round((card.monthlySpend/card.totalLimit)*100),100);
}else{scope.spendPercent=0;}
});
}};
}]);
})();