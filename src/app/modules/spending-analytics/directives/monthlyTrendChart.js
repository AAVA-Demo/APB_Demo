(function(){
'use strict';
angular.module('spendingAnalyticsModule').directive('monthlyTrendChart',[function(){
return{restrict:'E',scope:{data:'='},template:'<div><canvas id="monthlyTrendCanvas" width="400" height="200"></canvas></div>',link:function(scope,element){
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
const ctx=element.find('canvas')[0].getContext('2d');
const labels=newData.map(function(item){return item.month+' '+item.year;});
const values=newData.map(function(item){return item.totalSpend;});
new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Trend',data:values,borderColor:'#FF6384',fill:false}]},options:{responsive:true}});
}
});
}};
}]);
})();