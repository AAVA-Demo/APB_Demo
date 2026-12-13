(function(){
'use strict';
angular.module('spendingAnalyticsModule').directive('monthlyTrendChart',[function(){
return{restrict:'E',scope:{data:'='},template:'<div><canvas id="monthlyTrendChart" width="400" height="200"></canvas></div>',link:function(scope,element,attrs){
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
const ctx=document.getElementById('monthlyTrendChart').getContext('2d');
const labels=newData.map(function(d){return d.year+'-'+d.month;});
const values=newData.map(function(d){return d.totalSpend;});
new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spending Trend',data:values,borderColor:'#FF6384',backgroundColor:'rgba(255,99,132,0.2)',fill:true}]},options:{responsive:true}});
}
});
}};
}]);
})();