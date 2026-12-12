(function(){
'use strict';
angular.module('creditCardApp.analytics').directive('trendChart',function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="trendChart" width="400" height="200"></canvas>',
link:function(scope,element){
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var ctx=element.find('canvas')[0].getContext('2d');
var labels=newData.map(function(d){return d.month;});
var values=newData.map(function(d){return d.totalSpend;});
new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#36A2EB',fill:false}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
});
}
};
});
})();