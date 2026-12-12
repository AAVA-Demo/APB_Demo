(function(){
'use strict';
angular.module('spendingAnalytics').directive('spendTrendChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="trendChart" width="400" height="200"></canvas>',
link:function(scope,element){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(!newData||newData.length===0)return;
var labels=newData.map(function(d){return d.month;});
var values=newData.map(function(d){return d.totalSpend;});
if(chart){chart.destroy();}
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{label:'Monthly Spend',data:values,borderColor:'rgb(75,192,192)',backgroundColor:'rgba(75,192,192,0.2)',tension:0.1}]
},
options:{responsive:true,maintainAspectRatio:true,scales:{y:{beginAtZero:true}}}
});
});
}
};
}]);
})();