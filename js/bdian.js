var url = $request.url;
var body = $response.body;

if (/^https:\/\/bd-api\.kuwo\.cn\/api\/play\/music\/v2\/checkRight/i.test(url)) {
    var chec = JSON.parse(body);
    var obj  = {
        code: 200,
        msg: "success",
        reqId: chec.reqId,
        data: {
            status: 7
        },
        profileId: "site",
        curTime: Date.now()
    };

    body = JSON.stringify(obj);
    $done({ body });

} else if (/^https:\/\/bd-api\.kuwo\.cn\/api\/play\/music\/v2\/audioUrl/i.test(url)) {
    var audi = JSON.parse(body);
    var musicid = url.match(/[?&]musicId=([^&]+)/i)[1];

    var api1 = "https://mobi.kuwo.cn/mobi.s?f=web&source=kwplayer_ar_5.1.0.0_B_jiakong_vh.apk&type=convert_url_with_sign&br=2000kflac&format=mp3&user=" + Math.floor(Math.random() * 90000000 + 10000000) + "&rid=" + musicid;
    var api2 = "https://mobi.kuwo.cn/mobi.s?f=web&source=kwplayerhd_ar_6.1.0.0_tianbao_T1A_qirui.apk&type=convert_url_with_sign&br=2000kflac&format=mp3&user=" + Math.floor(Math.random() * 90000000 + 10000000) + "&rid=" + musicid;

    $task.fetch({
        url: api1,
        method: "GET"
    }).then(response => {
        var mobi = JSON.parse(response.body);

        if (!mobi || !mobi.data || mobi.data.duration < 15) {
            throw new Error("切换地址");
        }

        return mobi;
    }).catch(() => {
        return $task.fetch({
            url: api2,
            method: "GET"
        }).then(response => {
            return JSON.parse(response.body);
        });
    }).then(mobi => {
        var obj  = {
            code: 200,
            msg: "success",
            reqId: audi.reqId,
            data: {
                audioUrl: mobi.data.url,
                format: mobi.data.format,
                duration: mobi.data.duration,
                bitrate: mobi.data.bitrate,
                respCode: mobi.code,
                p2pAudioSourceId: mobi.data.p2p_audiosourceid,
                audioHttpsUrl: mobi.data.url
            },
            profileId: "site",
            curTime: Date.now()
        };

        $done({ body: JSON.stringify(obj) });
    }).catch(() => {
        $done({ body });
    });

} else if (/^https:\/\/bd-api\.kuwo\.cn\/api\/(ucenter\/users\/pub|ucenter\/users\/login)/i.test(url)) {
    var obj = JSON.parse(body);

    if (obj.data) {
        if (obj.data.userInfo) {
            var userInfo = obj.data.userInfo;

            userInfo.authType = 7;
            userInfo.isVip = 1;
            userInfo.vipType = 1;
            userInfo.payVipType = 1;
        }

        if (obj.data.payInfo) {
            var payInfo = obj.data.payInfo;

            payInfo.isVip = 1;
            payInfo.isVipBoolean = true;
            payInfo.isSigned = 1;
            payInfo.isSignedBoolean = true;
            payInfo.signType = 1;
            payInfo.signPayType = 1;
            payInfo.vipType = 1;
            payInfo.isPayVipBoolean = true;
            payInfo.isBigVipBoolean = true;
            payInfo.isBigPayVipBoolean = true;
            payInfo.isCtVipBoolean = true;
            payInfo.isCtPayVipBoolean = true;
            payInfo.isActVipBoolean = true;
            payInfo.payVipType = 1;
            payInfo.actVipType = 1;
            payInfo.expireDate = 2555856000000;
            payInfo.payExpireDate = 2555856000000;
            payInfo.bigExpireDate = 2555856000000;
            payInfo.bigPayExpireDate = 2555856000000;
            payInfo.ctExpireDate = 2555856000000;
            payInfo.ctPayExpireDate = 2555856000000;
            payInfo.actExpireDate = 2555856000000;
            payInfo.signedCount = 2;
            payInfo.lastPayment = 3;
            payInfo.isFreeCtVip = true;
        }
    }

    body = JSON.stringify(obj);
    $done({ body });

} else {
    $done({ body });
}
