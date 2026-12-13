(function(){
'use strict';
angular.module('spendingAnalytics').directive('chartDirective',chartDirective);
chartDirective.$inject=['$timeout'];
function chartDirective($timeout){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@'},
template:'<canvas id="analyticsChart" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('chartData',function(newData){
if(newData){
$timeout(function(){
if(chart){chart.destroy();}
var labels=[];
var data=[];
if(scope.chartType==='category'){
for(var i=0;i<newData.length;i++){
labels.push(newData[i].category);
data.push(newData[i].totalAmount);
}
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true}});
}else if(scope.chartType==='monthly'){
for(var j=0;j<newData.length;j++){
labels.push(newData[j].month);
data.push(newData[j].totalSpend);
}
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#36A2EB',fill:false}]},options:{responsive:true}});
}
},100);
}
});
}
};
}
})();