(function(){
'use strict';
angular.module('creditCardApp').directive('monthlyTrendsChart',function(){
return{
restrict:'E',
scope:{data:'='},
template:'<div class="chart-wrapper"><h4>Monthly Spend Trends</h4><canvas id="trendsChart" width="400" height="300"></canvas></div>',
link:function(scope,element,attrs){
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var ctx=element.find('canvas')[0].getContext('2d');
var labels=newData.map(function(d){return d.month;});
var spends=newData.map(function(d){return d.totalSpend;});
new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:spends,borderColor:'#007bff',backgroundColor:'rgba(0,123,255,0.1)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
});
}
};
});
})();